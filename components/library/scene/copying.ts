import { DoubleSide, Euler, Matrix4, MeshDepthMaterial, PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { CLOSET_Z, DESK, EYE, HEIGHT, INKWELL, LEDGE, MIRROR_X, ROOM, SLOPE, clamp, fieldOfView, interval, mix, softMax, type View } from './architecture.ts';
import { apply, coverAngle, HANDOVER, LAID_OPEN, holdLeft, holdRight, supportAtEdge } from './reading.ts';
import { PALM, PEN_GRIP, penGrip, RELAXED } from './grasps.ts';
import { carryPose } from './carry.ts';
import { CANT, FLAT, volume, type Volume } from './volume.ts';
import type { Grasp, Hands } from './hand.ts';
import { printCanvas } from './gilding.ts';
import { nib, quill, shaftAt } from './quill.ts';
import { nibAt, PLAIN, strokeTable, type Strokes } from './strokes.ts';
import type { World } from './world';
import type { Plates } from '../facsimile';

// The reader opens the original close by, as for reading, then leans in and
// stands it on the ledge, foot first. The right hand goes to the quill
// while the left still steadies the book, and the left hand follows to the
// blank page. Past 1 the page is dry and the hand comes to rest beside it.
export const LIFT_PAIR=3.86, WRITE_COPY=3.3, WRITTEN=1.3;
// The foot of the original touches the wood, then the book leans back.
const TOUCH=1.86;
export const SET_DOWN=2.1;
const OPEN=1.2, REACHED=2.86, FREE=2.42, LAID=3.12;

// Starts gently and then turns at an even rate.
const ease=(t:number)=>{const x=clamp(t);return x<.2?x*x/.4:x-.1+.1*interval(x,.2,1);};
// A hand sets off briskly and takes its time to arrive.
const reachFor=(t:number,a:number,b:number)=>{const x=Math.pow(clamp((t-a)/(b-a)),.78);return x*x*x*(x*(6*x-15)+10);};
const BLANK=1e-6;
const AMBER=new Vector3(.054,-.014,-.123);
const turn=(x:number,y=0,z=0)=>new Quaternion().setFromEuler(new Euler(x,y,z,'YXZ'));
const rigid=(position:Vector3,rotation:Quaternion)=>new Matrix4().compose(position,rotation,new Vector3(1,1,1));

const pitch=Math.atan2(SLOPE.high-SLOPE.low,SLOPE.foot-SLOPE.head);
const LEAN=.29;
// How far the quill is rolled in the fingers, in the well and on the page.
const IN_WELL=-.7, ON_PAGE=-1.2;
// Where the fingers take the shaft in the well, above the nib.
const IN_WELL_AT=.108;
// How far it stands up from the hand there.
const UPRIGHT=.6;
// From the nib to the heel of the writing hand, on the page.
const HEEL={x:.075,y:-.085}, BEND=.12;
// Both books in the frame of the desk. The binding lies along the slope
// or against the back of the recess, and its foot rests on the wood.
// An open binding reaches this far behind its own origin.
const THICK=.054;
const onSlope=rigid(new Vector3(0,DESK+SLOPE.low+.002,SLOPE.foot-.008)
  .add(new Vector3(0,Math.cos(pitch),Math.sin(pitch)).multiplyScalar(THICK))
  .add(new Vector3(0,Math.sin(pitch),-Math.cos(pitch)).multiplyScalar(HEIGHT/2)),turn(pitch-Math.PI/2));
const standing=(lean:number)=>rigid(new Vector3(0,DESK+LEDGE+Math.cos(lean)*HEIGHT/2+Math.sin(lean)*THICK,-.505-Math.sin(lean)*HEIGHT/2),turn(-lean).multiply(turn(0,-CANT)));
const onLedge=standing(LEAN);
const inWell=new Matrix4().makeTranslation(INKWELL.x,DESK+LEDGE+.083,INKWELL.z);

export const deskAt=(side:number)=>new Matrix4().makeRotationY(Math.PI/2).setPosition(MIRROR_X,0,side*ROOM/2+CLOSET_Z);

const narrow=(aspect:number)=>1-interval(aspect,.5,.85);

// The eye over the desk, in the frame of the desk.
type Look={y:number;z:number;pitch:number};
const corners=(frame:Matrix4,from=-1,to=1)=>[from,to].flatMap(y=>[-.236,.236].flatMap(x=>[-THICK,.02].map(z=>new Vector3(x,y*HEIGHT/2,z).applyMatrix4(frame))));
// As close as the reader can lean and still have every point in the
// picture, with `head` of its height left free above them.
function lookAt(points:Vector3[],aspect:number,head:number,y:number,nearest:number,settle=.5):Look {
  const tan=Math.tan(fieldOfView(aspect)*Math.PI/360),margin=.045;
  const up=Math.atan(tan*(1-2*Math.max(head,margin))),down=Math.atan(tan*(1-2*margin));
  let near=nearest,far=1.7;
  const pose=(z:number)=>{
    const angles=points.map(p=>Math.atan2(p.y-y,z-p.z));
    const high=Math.max(...angles),low=Math.min(...angles);
    const slack=up+down-(high-low);
    // Whatever room is left goes above and below in equal parts.
    const pitch=high-up+slack*settle;
    const wide=points.every(p=>{
      const depth=(z-p.z)*Math.cos(pitch)+(p.y-y)*Math.sin(pitch);
      return depth>.05&&Math.abs(p.x)<tan*aspect*depth*(1-2*margin);
    });
    return {fits:slack>=0&&wide,look:{y,z,pitch}};
  };
  if(pose(near).fits)return pose(near).look;
  for(let i=0;i<18;i++){
    const z=(near+far)/2;
    if(pose(z).fits)far=z;else near=z;
  }
  return pose(far).look;
}
const both=[...corners(onLedge),...corners(onSlope)];
// While writing, the eyes need the whole copy and only the foot of the original.
const page=[...corners(onSlope),...corners(onLedge,-1,-.35)];
const stood=[...corners(onLedge),...corners(onSlope,.62,1)];
let framed:{aspect:number;head:number;rest:Look;write:Look;place:Look}|undefined;
function looks(aspect:number,height:number){
  // The two choices stand above the pages once the copy is written.
  const head=clamp(104/height,.06,.34);
  if(framed?.aspect!==aspect||framed.head!==head)framed={aspect,head,
    rest:lookAt(both,aspect,head,EYE+.02,.12),
    write:lookAt(page,aspect,0,EYE-.035,.03),
    place:lookAt(stood,aspect,0,EYE-.06,0,mix(.9,.55,narrow(aspect)))};
  return framed;
}

// The reader leans in to stand the original on the ledge, glances at the
// inkwell, bends over the page to write, and sits back to compare the two.
export function overDesk(view:View,aspect:number,seconds:number,writing=0,height=800):View {
  const {rest,write,place}=looks(aspect,height);
  const start:Look={y:view.y,z:view.x-MIRROR_X,pitch:view.pitch};
  const blend=(a:Look,b:Look,t:number):Look=>({y:mix(a.y,b.y,t),z:mix(a.z,b.z,t),pitch:mix(a.pitch,b.pitch,t)});
  const lean=interval(seconds,mix(.62,1.05,narrow(aspect)),TOUCH+.04),bend=interval(seconds,REACHED-.42,LIFT_PAIR+.02);
  const back=interval(writing,.94,WRITTEN);
  const at=blend(blend(start,place,lean),blend(write,rest,back),bend);
  // The eyes stay on the book as it comes up to be opened.
  at.pitch+=.05*interval(seconds,.2,.7)*(1-interval(seconds,.9,1.5));
  const glance=interval(seconds,SET_DOWN-.1,REACHED-.2)*(1-interval(seconds,REACHED-.1,LIFT_PAIR-.1));
  return {...view,x:MIRROR_X+at.z,y:at.y,pitch:at.pitch,yaw:view.yaw-mix(.07,.1,narrow(aspect))*glance};
}

export function copying(world:World,original:Volume,hands:Hands,plates:Plates,side:number) {
  const {actors,camera,stage,scene,materials}=world;
  const desk=deskAt(side);
  const twin=volume(materials,false);
  const pen=quill();
  actors.add(pen.mesh);
  const inks=[plates.page,plates.copy].map(printCanvas);
  const {left,right}=hands;
  const angle=new Quaternion(),target=new Vector3(),pose=new Euler(0,0,0,'YXZ'),one=new Vector3();
  const first=original.paint.uniforms, second=twin.paint.uniforms;
  const plan:Strokes=plates.strokes??PLAIN;
  const {rows,heading}=strokeTable(plan);
  second.strokes.value.forEach((row,i)=>row.fromArray(rows[i]));
  second.heading.value.fromArray(heading);
  const fromLamp=new PerspectiveCamera();
  fromLamp.matrixAutoUpdate=false;
  const depthOnly=new MeshDepthMaterial({side:DoubleSide,colorWrite:false});
  const clear=second.fingers.value;
  const toEye=new Matrix4(), book=new Matrix4(), page=new Matrix4(), held=new Matrix4();

  // The blank copy already lies open on the slope when the reader turns
  // into the recess. It belongs to the room until the hands reach it.
  function wait() {
    original.paint.uniforms.impression.value=null;
    pen.mesh.visible=false;
    materials.uniforms.quillTaken.value=false;
    scene.add(twin.group);
    // Half light there matches the reading light in the hands.
    twin.illuminate(.52);
    second.amber.value.set(0,0,0);
    desk.clone().multiply(onSlope).decompose(twin.group.position,twin.group.quaternion,twin.group.scale);
    second.inRoom.value.identity();
    // Its running heads and rules are already printed.
    second.written.value=BLANK;
  }
  second.edition.value.copy(first.edition.value);
  second.impression.value=inks[1];
  twin.open(FLAT);
  wait();
  void world.ready(twin.group,pen.mesh);
  // The height of the open pages above the back of the binding, by the
  // distance from the fold. Both sides are alike.
  twin.group.updateMatrixWorld(true);
  const back=twin.group.matrixWorld.clone().invert();
  const profile=Array.from({length:23},(_,i)=>twin.edge(i/22,.5,0).applyMatrix4(back));
  function paper(x:number){
    const d=Math.abs(x);
    let i=1;
    while(i<profile.length-1&&Math.abs(profile[i].x)<d)i++;
    const a=profile[i-1],b=profile[i];
    return mix(a.z,b.z,clamp((d-Math.abs(a.x))/(Math.abs(b.x)-Math.abs(a.x))));
  }

  // The hands are posed in eye space. Bring the lamp into the same
  // frame, retaining the traveller's depth already in the shadow map.
  function cast(lamp:PerspectiveCamera){
    const {renderer}=world;
    fromLamp.projectionMatrix.copy(lamp.projectionMatrix);
    fromLamp.matrix.multiplyMatrices(camera.matrixWorldInverse,lamp.matrixWorld);
    fromLamp.updateMatrixWorld(true);
    const auto=renderer.autoClear,material=actors.overrideMaterial;
    try{
      actors.overrideMaterial=depthOnly;
      renderer.autoClear=false;
      renderer.render(actors,fromLamp);
    }finally{
      actors.overrideMaterial=material;
      renderer.autoClear=auto;
    }
  }

  // A grasp in the frame of a book, carried into the frame of the eye.
  function seen(frame:Matrix4,grasp:Grasp):Grasp {
    return {position:grasp.position.clone().applyMatrix4(frame),
      rotation:new Quaternion().setFromRotationMatrix(frame).multiply(grasp.rotation),digits:grasp.digits,cup:grasp.cup};
  }
  const between=(a:Grasp,b:Grasp,t:number):Grasp=>({position:a.position.clone().lerp(b.position,t),
    rotation:a.rotation.clone().slerp(b.rotation,t),digits:a.digits.map((v,i)=>mix(v,b.digits[i],t)),cup:mix(a.cup??0,b.cup??0,t)});

  // The wrist that puts the shaft of a posed quill between the fingers.
  // `up` is how far above the nib they hold it.
  function hold(quillAt:Matrix4,up:number,roll:number,upright=0):Grasp {
    const wrist=quillAt.clone().multiply(new Matrix4().makeTranslation(...shaftAt(up))).multiply(penGrip(roll,upright));
    const grasp={position:new Vector3(),rotation:new Quaternion(),digits:PEN_GRIP};
    wrist.decompose(grasp.position,grasp.rotation,one);
    return grasp;
  }
  const inch=(u:number)=>.444*(u-.5),rise=(v:number)=>.336*(v-.5);
  // The hand turned to the page with the nib at a point on the paper. The
  // heel of the hand rests on the page and follows the writing slowly. The
  // wrist turns about it for each stroke, and the arm slides the rest.
  function penAt(near:Vector3,tip:Vector3):Matrix4 {
    const hand=turn(.04,.62,.48);
    const shaft=rigid(new Vector3(),hand).multiply(penGrip(ON_PAGE).invert());
    const from=new Vector3(...nib()).applyMatrix4(shaft);
    // Sideways from the line between the heel and the nib. A long stroke
    // moves the whole arm, so the wrist never bends far.
    const aside=((tip.y-near.y)*-HEEL.x+(tip.x-near.x)*HEEL.y)/(HEEL.x**2+HEEL.y**2);
    const swing=turn(0,0,BEND*Math.tanh(.4*aside/BEND));
    const at=new Vector3().setFromMatrixPosition(shaft).sub(from).applyQuaternion(swing).add(tip);
    return rigid(at,swing.multiply(new Quaternion().setFromRotationMatrix(shaft)));
  }
  const REST={x:.15,y:-.15};
  function writingAt(writing:number,tall:number,breath:number):Matrix4 {
    const w=clamp(writing),done=interval(writing,1.01,WRITTEN-.02);
    const at=nibAt(plan,w),near={x:0,y:0};
    const n=9;
    for(let i=0;i<n;i++){
      const p=nibAt(plan,w+.16*(i/(n-1)-.5));
      near.x+=p.x/n;
      near.y+=p.y/n;
    }
    const x=mix(REST.x,.128,tall),y=mix(REST.y,-.142,tall);
    const point=(p:{x:number;y:number},lift:number)=>{
      const v=new Vector3(mix(inch(p.x),x,done),mix(rise(p.y),y,done),0);
      v.z=paper(v.x)+lift;
      return v;
    };
    // The nib comes down on the first letter and leaves after the last.
    const above=.011*Math.max(1-interval(writing,0,.02),done)+.0065*at.up*(1-done)+.0016*breath*done;
    return penAt(point(near,0),point(at,above));
  }

  function show(seconds:number,writing:number,time:number,ink=writing){
    const start=interval(seconds,0,.6);
    const tall=narrow(camera.aspect);
    stage.fov=camera.fov;
    stage.aspect=camera.aspect;
    stage.updateProjectionMatrix();
    toEye.multiplyMatrices(camera.matrixWorldInverse,desk);
    // The opposite hand must keep its pinch until the first hand has
    // rounded the corner. The hinge and grip each ease their own motion.
    const opening=seconds<OPEN?mix(HANDOVER,LAID_OPEN,ease((seconds-.22)/(OPEN-.22)))
      :mix(LAID_OPEN,1,clamp((seconds-OPEN)/(TOUCH-OPEN)));
    const open=coverAngle(opening);
    const breath=interval(seconds,REACHED,LIFT_PAIR)*Math.sin(time*1.76);
    const group=original.group;

    first.impression.value=inks[0];
    first.written.value=WRITTEN;
    first.inRoom.value.copy(camera.matrixWorld);
    original.open(open);
    original.illuminate(mix(.72,1,start));
    group.visible=true;
    // Both hands open the book low and close, where the reader holds it to
    // read. It then goes out to the ledge as the reader leans in.
    carryPose(group,stage,{lowered:1});
    const swing=Math.sin(open*Math.PI),tan=Math.tan(stage.fov*Math.PI/360);
    const fit=softMax(HEIGHT*.5/.74,mix(.18,mix(.197,.26,open),tall)/stage.aspect,.03);
    const spread=softMax(.46,fit/tan,.26);
    const low=.046+.2*spread*tan*interval(stage.aspect,1.05,.62);
    target.set(-.117*(1-open),-low-.011*swing,-spread-.13*swing);
    pose.set(-.19+.145*open,mix(.174,-CANT,open),.056*(1-open));
    group.position.lerp(target,start);
    group.quaternion.slerp(angle.setFromEuler(pose),start);
    // It stands almost upright when its foot touches, then leans back.
    const settle=clamp((seconds-TOUCH)/(SET_DOWN-.06-TOUCH));
    book.multiplyMatrices(toEye,standing(mix(-.02,LEAN,settle*settle*(1.6-.6*settle))));
    target.setFromMatrixPosition(book);
    const out=interval(seconds,1.02,TOUCH+.02),up=interval(seconds,.92,1.6),down=interval(seconds,1.56,TOUCH);
    // Up first, so the foot clears the head of the blank page.
    const clearance=mix(.06-.035*interval(stage.aspect,1.7,2.1),.135,tall)*(up-down);
    group.position.set(mix(group.position.x,target.x,out),
      mix(group.position.y,target.y,mix(up,out,.4))+clearance,mix(group.position.z,target.z,out));
    group.quaternion.slerp(angle.setFromRotationMatrix(book),out);
    group.updateMatrixWorld(true);

    page.multiplyMatrices(toEye,onSlope);
    actors.add(twin.group);
    twin.illuminate(1);
    // The room is printed warmer than the hands. Let the paper pass from
    // one to the other instead of turning white between two frames.
    second.amber.value.copy(AMBER).multiplyScalar(1-interval(seconds,0,.9));
    page.decompose(twin.group.position,twin.group.quaternion,twin.group.scale);
    twin.group.updateMatrixWorld(true);
    second.inRoom.value.copy(camera.matrixWorld);
    second.written.value=Math.max(BLANK,ink);

    // The left hand steadies the original a moment longer, then lets go
    // and comes down flat on the near corner of the blank page.
    actors.add(left.wrist);
    left.wrist.visible=true;
    const lets=reachFor(seconds,FREE-.12,FREE+.3),rest=reachFor(seconds,FREE,LAID);
    const l=seen(group.matrixWorld,holdLeft(opening,original,open,false,0));
    if(lets){
      l.position.add(new Vector3(-.05,-.05,.05).multiplyScalar(lets));
      l.digits=l.digits.map((v,i)=>mix(v,RELAXED[i],.55*lets));
    }
    const palm=seen(page,{position:new Vector3(-.232,-.232,paper(.232)+PALM.height+.0012*breath),
      rotation:turn(PALM.pitch,-PALM.roll,-.40),digits:PALM.digits});
    const lh=between(l,palm,rest);
    // The fingers land last.
    lh.digits=lh.digits.map((v,i)=>mix(v,RELAXED[i],.35*Math.sin(Math.PI*rest)));
    lh.position.z+=.03*Math.sin(Math.PI*rest);
    apply(left,lh);

    // The right hand crosses to the well, closes on the shaft, and
    // brings the quill to the page.
    actors.add(right.wrist);
    right.wrist.visible=seconds>0;
    let r=seen(group.matrixWorld,holdRight(opening,original,false,false));
    // It comes up from the reader's side to take the other cover.
    r.position.add(new Vector3(.06,-.24,.02).multiplyScalar(1-interval(seconds,0,.36)));
    const taking=seconds>=REACHED;
    const parting=reachFor(seconds,SET_DOWN,SET_DOWN+.34);
    if(parting){
      r.position.add(new Vector3(.055,-.015,.05).multiplyScalar(parting));
      r.digits=r.digits.map((v,i)=>mix(v,RELAXED[i],.7*parting));
    }
    held.multiplyMatrices(toEye,inWell);
    let lip=-1;
    if(!taking){
      const reach=reachFor(seconds,SET_DOWN+.02,REACHED);
      const grip=hold(held,IN_WELL_AT,IN_WELL,UPRIGHT);
      // The fingers are open on the way and close as they arrive.
      const openHand={...grip,digits:grip.digits.map((v,i)=>mix(v,RELAXED[i],.6*(1-interval(seconds,REACHED-.24,REACHED-.01))))};
      r=between(r,openHand,reach);
      r.position.z+=.035*Math.sin(Math.PI*reach);
    }else{
      const writer=page.clone().multiply(writingAt(writing,tall,breath));
      const bring=reachFor(seconds,REACHED+.03,LIFT_PAIR+.04);
      const a=new Vector3(),b=new Vector3(),qa=new Quaternion(),qb=new Quaternion();
      held.decompose(a,qa,one);
      writer.decompose(b,qb,one);
      // Clear the lip of the well before turning the hand.
      const across=interval(bring,.1,1);
      a.lerp(b,across);
      const raised=.07*Math.sin(Math.PI*Math.pow(bring,.56));
      if(across<.02)lip=.012-raised;
      a.y+=raised;
      held.compose(a,qa.slerp(qb,across),new Vector3(1,1,1));
      const roll=interval(bring,.1,.8);
      r=hold(held,mix(IN_WELL_AT,.036,roll),mix(IN_WELL,ON_PAGE,roll),UPRIGHT*(1-roll));
    }
    apply(right,r);
    pen.mesh.visible=taking;
    materials.uniforms.quillTaken.value=taking;
    // The well hides the shaft until the nib has cleared its lip.
    pen.place(held,lip);
    left.reach(stage,1.08*supportAtEdge(opening)*(1-rest));
    right.reach(stage,supportAtEdge(opening)*(1-interval(seconds,SET_DOWN,REACHED)));
    left.wrist.updateMatrixWorld(true);
    right.wrist.updateMatrixWorld(true);
    hands.contact(rest>.5?twin:original,undefined,rest>.5?twin:original);
    (rest>.5?first:second).fingers.value=clear;
  }
  // The reader can change the second impression at the desk. Both
  // canvases have the same size, so reuse the texture and the pose.
  function reprint(page=plates.copy) {
    if(inks[1].image===page)return;
    inks[1].image=page;
    inks[1].needsUpdate=true;
  }
  return {show,cast,book:plates.book,copy:twin,pen:pen.mesh,reprint,leave:wait,dispose(){
    materials.uniforms.quillTaken.value=false;
    first.impression.value=null;
    first.written.value=0;
    depthOnly.dispose();
    pen.dispose();
    for(const ink of inks)ink.dispose();
    twin.dispose();
  }};
}
