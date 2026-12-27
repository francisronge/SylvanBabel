const deepFreeze = (value) => {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.values(value).forEach(deepFreeze);
  return Object.freeze(value);
};

const EFFORT_LEVELS = Object.freeze(['low', 'medium', 'high', 'xhigh', 'max']);

export const RESEARCH_MODEL_CATALOG = deepFreeze([
  {
    id: 'openai:gpt-6.1-sol',
    label: 'GPT-6.1 Sol',
    provider: 'openai',
    providerRoute: 'gpt',
    providerModel: 'gpt-6.1-sol',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'codex-responses',
    controls: [
      {
        id: 'reasoning.effort',
        label: 'Reasoning effort',
        values: ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: { store: false, stream: true },
    documentation: {
      retrievedOn: '2026-09-29',
      source: 'Codex host model catalog'
    },
    // Babel's generation routes call the OpenAI API with the server's key. The fields
    // above stay the Codex OAuth qualification transport, whose efforts include `ultra`.
    generationRoute: {
      api: 'responses',
      controls: [
        {
          id: 'reasoning.effort',
          label: 'Reasoning effort',
          values: ['low', 'medium', 'high', 'xhigh', 'max'],
          qualificationDefault: 'high'
        }
      ],
      requestPolicy: {
        maxOutputTokens: 128000,
        background: true,
        store: true
      },
      documentation: {
        retrievedOn: '2026-11-03',
        url: 'https://developers.openai.com/api/docs/models/gpt-6.1-sol'
      }
    }
  },
  {
    id: 'openai:gpt-6-astra',
    label: 'GPT-6 Astra',
    provider: 'openai',
    providerRoute: 'gpt',
    providerModel: 'gpt-6-astra',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'responses',
    controls: [
      {
        id: 'reasoning.effort',
        label: 'Reasoning effort',
        values: ['low', 'medium', 'high', 'xhigh', 'max'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      background: true,
      store: true
    },
    documentation: {
      retrievedOn: '2026-09-05',
      url: 'https://developers.openai.com/api/docs/models/gpt-6-astra'
    }
  },
  {
    id: 'openai:gpt-6-sol',
    label: 'GPT-6 Sol',
    provider: 'openai',
    providerRoute: 'gpt',
    providerModel: 'gpt-6-sol',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'responses',
    controls: [
      {
        id: 'reasoning.effort',
        label: 'Reasoning effort',
        values: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      background: true,
      store: true
    },
    documentation: {
      retrievedOn: '2026-09-23',
      url: 'https://developers.openai.com/api/docs/models/gpt-6-sol'
    }
  },
  {
    // Qualification-only entry. Keep the public generation route unchanged until
    // this model has its own route qualification.
    id: 'openai:gpt-6.3-astra',
    label: 'GPT-6.3 Astra',
    provider: 'openai',
    providerRoute: 'gpt',
    providerModel: 'gpt-6.3-astra',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'codex-responses',
    controls: [
      {
        id: 'reasoning.effort',
        label: 'Reasoning effort',
        values: ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: { store: false, stream: true },
    documentation: {
      retrievedOn: '2026-12-21',
      source: 'OpenAI account model catalog'
    }
  },
  {
    id: 'openai:gpt-5.6-sol',
    label: 'GPT 5.6 Sol',
    provider: 'openai',
    providerRoute: 'gpt',
    providerModel: 'gpt-5.6-sol',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'responses',
    controls: [
      {
        id: 'reasoning.effort',
        label: 'Reasoning effort',
        values: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      background: true,
      store: true
    },
    documentation: {
      retrievedOn: '2026-09-05',
      url: 'https://developers.openai.com/api/docs/models/gpt-5.6-sol'
    }
  },
  {
    id: 'anthropic:claude-opus-5-6',
    label: 'Claude Opus 5.6',
    provider: 'anthropic',
    providerRoute: 'claude',
    providerModel: 'claude-opus-5-6',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'messages',
    controls: [
      {
        id: 'output_config.effort',
        label: 'Effort',
        values: EFFORT_LEVELS,
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      thinking: {
        requestMode: 'explicit-adaptive',
        value: { type: 'adaptive', display: 'omitted' }
      },
      omitSamplingParameters: true
    },
    constraints: {
      dataRetention: '30-days-required',
      zeroDataRetention: 'requires-explicit-authorization'
    },
    documentation: {
      retrievedOn: '2026-12-21',
      url: 'https://platform.claude.com/docs/en/models/overview'
    }
  },
  {
    // Qualification runner only; not offered on Babel's generation routes.
    id: 'anthropic:claude-opus-5-5',
    label: 'Claude Opus 5.5',
    provider: 'anthropic',
    providerRoute: 'claude',
    providerModel: 'claude-opus-5-5',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'messages',
    controls: [
      {
        id: 'output_config.effort',
        label: 'Effort',
        values: EFFORT_LEVELS,
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      thinking: {
        requestMode: 'explicit-adaptive',
        value: { type: 'adaptive', display: 'omitted' }
      },
      omitSamplingParameters: true
    },
    documentation: {
      retrievedOn: '2026-10-17',
      url: 'https://platform.claude.com/docs/en/models/overview'
    }
  },
  {
    id: 'anthropic:claude-opus-5',
    label: 'Claude Opus 5',
    provider: 'anthropic',
    providerRoute: 'claude',
    providerModel: 'claude-opus-5',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'messages',
    controls: [
      {
        id: 'output_config.effort',
        label: 'Effort',
        values: EFFORT_LEVELS,
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      thinking: {
        requestMode: 'explicit-adaptive',
        value: { type: 'adaptive', display: 'omitted' }
      },
      omitSamplingParameters: true
    },
    documentation: {
      retrievedOn: '2026-09-05',
      url: 'https://platform.claude.com/docs/en/models/overview'
    }
  },
  {
    id: 'anthropic:claude-fable-5-1',
    label: 'Claude Fable 5.1',
    provider: 'anthropic',
    providerRoute: 'claude',
    providerModel: 'claude-fable-5-1',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'messages',
    controls: [
      {
        id: 'output_config.effort',
        label: 'Effort',
        values: EFFORT_LEVELS,
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      thinking: {
        requestMode: 'implicit-always-on'
      },
      omitSamplingParameters: true
    },
    constraints: {
      dataRetention: '30-days-required',
      zeroDataRetention: 'requires-explicit-authorization'
    },
    documentation: {
      retrievedOn: '2026-09-05',
      url: 'https://platform.claude.com/docs/en/models/fable-5-1/migration-guide'
    }
  },
  {
    // Qualification-only entry. Keep the public generation route unchanged until
    // this model has its own route qualification.
    id: 'anthropic:claude-fable-5-2',
    label: 'Claude Fable 5.2',
    provider: 'anthropic',
    providerRoute: 'claude',
    providerModel: 'claude-fable-5-2',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'messages',
    controls: [
      {
        id: 'output_config.effort',
        label: 'Effort',
        values: EFFORT_LEVELS,
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxOutputTokens: 128000,
      thinking: {
        requestMode: 'implicit-always-on'
      },
      omitSamplingParameters: true
    },
    constraints: {
      dataRetention: '30-days-required',
      zeroDataRetention: 'requires-explicit-authorization'
    },
    documentation: {
      retrievedOn: '2026-12-21',
      source: 'Anthropic account model catalog'
    }
  },
  {
    id: 'google:gemini-4-neon',
    label: 'Gemini Neon',
    provider: 'google',
    providerRoute: 'gemini',
    providerModel: 'gemini-4-neon',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'interactions',
    controls: [
      {
        id: 'generation_config.thinking_level',
        label: 'Thinking level',
        values: ['low', 'medium', 'high', 'xhigh'],
        qualificationDefault: 'high'
      }
    ],
    // Only a background interaction may write more than 65,536 tokens in one
    // answer, and Google requires `store` for one.
    requestPolicy: {
      maxOutputTokens: 128000,
      background: true,
      store: true,
      omitSamplingParameters: true
    },
    documentation: {
      retrievedOn: '2026-12-27',
      url: 'https://ai.google.dev/gemini-api/docs/models/gemini-4-neon'
    }
  },
  {
    id: 'meta:muse-spark-1.2',
    label: 'Muse Spark 1.2',
    provider: 'meta',
    providerRoute: 'muse',
    providerModel: 'muse-spark-1.2',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'pending-settings',
    api: 'openai-compatible',
    controls: [],
    requestPolicy: {},
    documentation: {
      retrievedOn: '2026-08-30',
      url: 'https://developer.meta.com/ai/models/muse-spark/'
    }
  },
  {
    id: 'zai:glm-5.3-flash',
    label: 'GLM 5.3 Flash',
    provider: 'zai',
    providerRoute: 'glm',
    providerModel: 'glm-5.3-flash',
    qualificationStatus: 'unqualified',
    qualificationConfiguration: 'configured',
    api: 'chat-completions',
    controls: [
      {
        id: 'reasoning_effort',
        label: 'Reasoning effort',
        values: ['low', 'high', 'max'],
        qualificationDefault: 'high'
      }
    ],
    requestPolicy: {
      maxTokens: 131072,
      thinking: {
        requestMode: 'implicit-always-on'
      }
    },
    documentation: {
      retrievedOn: '2026-08-30',
      url: 'https://docs.z.ai/guides/vlm/glm-5.3-flash'
    }
  }
]);

const MODEL_BY_ID = new Map(RESEARCH_MODEL_CATALOG.map((entry) => [entry.id, entry]));

// Available for local integration testing, not yet qualified for public release.
export const GENERATION_MODEL_IDS = Object.freeze([
  'openai:gpt-6-astra',
  'openai:gpt-6-sol',
  'openai:gpt-6.1-sol',
  'anthropic:claude-opus-5-6',
  'anthropic:claude-opus-5',
  'anthropic:claude-fable-5-1',
  'google:gemini-4-neon'
]);

/**
 * The version of Babel's generation routes: which models they accept and each one's
 * provider, API, controls and request policy. Every generation record carries it.
 * Change it with any change to those routes; tests/researchModelCatalog.test.mjs pins
 * each version's fingerprint. Records without it predate versioning (the six routes
 * of `model-routes-v1`); v2 adds GPT-6.1 Sol through the OpenAI API key; v3 adds Claude Opus 5.6;
 * v4 removes Kimi K3 and Grok 4.6; v5 adds Gemini Neon.
 */
export const MODEL_ROUTE_CONFIG_VERSION = 'model-routes-v5';

// An entry's `generationRoute`, when present, replaces its transport fields on the
// generation routes; qualification runners keep reading the entry itself.
const GENERATION_MODEL_BY_ID = new Map(GENERATION_MODEL_IDS.map((id) => {
  const { generationRoute, ...entry } = MODEL_BY_ID.get(id);
  return [id, generationRoute ? deepFreeze({ ...entry, ...generationRoute }) : MODEL_BY_ID.get(id)];
}));

export const getResearchModel = (modelId) => MODEL_BY_ID.get(String(modelId || '').trim()) || null;

/** The model as Babel's generation routes call it, or null when they do not offer it. */
export const getGenerationModel = (modelId) =>
  GENERATION_MODEL_BY_ID.get(String(modelId || '').trim()) || null;

export const resolveResearchModelSelection = (modelId, requestedSettings = {}) => {
  const model = getResearchModel(modelId);
  if (!model) throw new TypeError(`Unknown research model: ${String(modelId || '')}`);
  return resolveSelection(model, requestedSettings);
};

export const resolveGenerationModelSelection = (modelId, requestedSettings = {}) => {
  const model = getGenerationModel(modelId);
  if (!model) throw new TypeError(`Not enabled for generation: ${String(modelId || '')}`);
  return resolveSelection(model, requestedSettings);
};

const resolveSelection = (model, requestedSettings) => {
  if (model.qualificationConfiguration !== 'configured') {
    throw new TypeError(
      `Qualification settings have not been finalized for ${model.id}.`
    );
  }
  if (!requestedSettings || typeof requestedSettings !== 'object' || Array.isArray(requestedSettings)) {
    throw new TypeError('Research model settings must be an object.');
  }

  const controlById = new Map(model.controls.map((control) => [control.id, control]));
  const unknownSettings = Object.keys(requestedSettings).filter((key) => !controlById.has(key));
  if (unknownSettings.length > 0) {
    throw new TypeError(`Unsupported settings for ${model.id}: ${unknownSettings.join(', ')}`);
  }

  const nativeSettings = Object.fromEntries(model.controls.map((control) => {
    const requested = Object.prototype.hasOwnProperty.call(requestedSettings, control.id)
      ? String(requestedSettings[control.id] || '').trim()
      : control.qualificationDefault;
    if (!control.values.includes(requested)) {
      throw new TypeError(
        `${control.id} for ${model.id} must be one of: ${control.values.join(', ')}.`
      );
    }
    return [control.id, requested];
  }));

  return deepFreeze({
    catalogId: model.id,
    label: model.label,
    provider: model.provider,
    providerRoute: model.providerRoute,
    providerModel: model.providerModel,
    qualificationStatus: model.qualificationStatus,
    nativeSettings,
    requestPolicy: model.requestPolicy,
    ...(model.constraints ? { constraints: model.constraints } : {})
  });
};
