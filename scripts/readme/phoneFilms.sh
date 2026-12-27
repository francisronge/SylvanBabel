#!/bin/zsh
# Repacks the README's animations for phones: docs/images/readme/phone/*.avif.
#
# iOS plays an animated AVIF by opening a decoder for every frame, one at a
# time for the whole page, and replaying everything since the last keyframe. So
# keyframes stand close together, no frame depends on a later one, the
# rate is 15 a second and repeated frames are dropped. On phones the README's
# books are still pictures for the same reason. An MP4 in place of a picture is
# no way out: iOS loses it when another app takes the video decoder.
set -e
cd ${0:h}/../../docs/images/readme
mkdir -p phone
for film in 'film 960 42' 'derive 1080 38' 'library 1080 38' 'desk 1080 38'; do
  read -r name width crf <<< $film
  ffmpeg -v error -y -i $name.avif -map 0:v:1 -an \
    -vf "fps=15,mpdecimate=hi=192:lo=96:frac=0.01:max=14,scale=$width:-2:flags=lanczos" -fps_mode vfr \
    -pix_fmt yuv420p10le -c:v libsvtav1 -preset 5 -crf $crf -g 12 -svtav1-params pred-struct=1 phone/$name.avif
done
