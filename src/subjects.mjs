// Each guide has one home. Order each group from broad introductions to
// narrower techniques. A short label fits even the smallest phone control.
import assert from 'node:assert/strict'

function subject(category,short,color,ids,keywords='',aliases=[]){
  return {category,short,color,ids:ids.split(' '),keywords,aliases}
}

export const subjectGroups=[
  {name:'Learning methods',items:[
    subject('AI Foundations','Foundations','purple',
      'shannon dartmouth perceptron backprop lottery',
      'neural networks deep learning theory',['Foundational Papers','Deep Learning']),
    subject('Machine Learning','ML','teal',
      'esl svm forest xgboost','statistical learning ML'),
    subject('Reinforcement Learning','RL','teal',
      'dqn a3c ppo alphago dreamer','RL rewards policies'),
    subject('Meta-Learning','Meta-learning','blue',
      'matching proto maml l2l meta-lstm','few-shot learning adaptation',['Meta-Learning and Few-Shot Learning']),
    subject('Graph Neural Networks','Graphs','orange',
      'patchy-san gcn sage gat gin','GNN GNNs message passing')
  ]},
  {name:'Images and other media',items:[
    subject('Computer Vision','Vision','orange',
      'hog alexnet resnet faster-rcnn yolo vit nerf','image recognition deep learning'),
    subject('Image Generation','Image models','blue',
      'vae gan diffusion latent','generative AI synthesis deep learning',['Generative and Multimodal AI']),
    subject('Multimodal Models','Multimodal','pink',
      'clip flamingo llava gemini colpali pixtral molmo','vision language VLM images and text')
  ]},
  {name:'Language and architecture',items:[
    subject('Word Embeddings','Embeddings','pink',
      'word2vec glove elmo','natural language processing NLP vectors',['Natural Language Processing (NLP)']),
    subject('Model Architecture','Architecture','purple',
      'attention illustrated rope gqa flashattention flashattention2 ringattention mamba mixtral deepseek-v2 deepseek-v3',
      'neural network architecture deep learning',['Transformer Foundations','Efficient Attention & Architecture Innovations']),
    subject('Language Models','LLMs','purple',
      'gpt1 bert gpt2 roberta t5 gpt3 gpt4 llama llama2 llama3 mistral7b gemma2 qwen3 modernbert',
      'large language models LLM LLMs foundation models NLP pretraining',
      ['Large Language Models and Foundation Models','The GPT Lineage','Open-Source LLM Milestones']),
    subject('Long Context','Long context','orange',
      'alibi yarn longbench-v2 self-route michelangelo','LLM context window')
  ]},
  {name:'Training, testing and deployment',items:[
    subject('Data & Scaling','Scaling','teal',
      'scaling chinchilla data-constrained-scaling fineweb emergent-abilities emergence-mirage',
      'LLM scaling laws training data compute',['Scaling Laws & Training Theory']),
    subject('Fine-Tuning','Fine-tuning','blue',
      'lora qlora dora prefix-tuning peft-guide llamafactory','LLM adaptation PEFT finetuning',['Parameter-Efficient Fine-Tuning']),
    subject('Alignment & Safety','Alignment','pink',
      'instructgpt hh-rlhf constitutional-ai dpo spin grpo dapo verify-step-by-step deliberative-alignment',
      'LLM preferences feedback reward'),
    subject('Efficient Inference','Inference','teal',
      'gptq awq vllm speculative-decoding medusa','LLM decoding optimization',['Quantization & Inference Optimization']),
    subject('Model Evaluation','Evaluation','blue',
      'mmlu gpqa ifeval arc','benchmark evaluation testing',['Data Engineering & Evaluation']),
    subject('Ethics & Fairness','AI ethics','pink',
      'shades datasheets cards mythos abstraction','bias accountability responsible AI',['AI Ethics and Fairness'])
  ]},
  {name:'Reasoning and applications',items:[
    subject('Prompting','Prompting','orange',
      'prompt-report cot zero-shot-cot tree-of-thoughts self-consistency','LLM prompt engineering reasoning',['Prompting & Reasoning Strategies']),
    subject('Reasoning','Reasoning','purple',
      'reinforced-reasoning-survey reasoning-blueprint star test-time-compute deepseekr1 s1 kimi-k15 limo long-cot',
      'LLM reasoning models chain of thought',['Reasoning Models']),
    subject('Retrieval & RAG','Retrieval','orange',
      'rag colbert mteb graphrag self-rag ragas extrinsic-hallucinations',
      'search retrieval augmented generation',['Retrieval-Augmented Generation']),
    subject('AI Agents','Agents','teal',
      'react toolformer voyager memgpt effective-agents generative-agents swe-agent','LLM agents tools',['Agents & Tool Use']),
    subject('Code Generation','Code','blue',
      'codex starcoder deepseek-coder alphacode qwen25-coder alphacodium swe-bench','programming software engineering')
  ]}
]

export const subjects=new Map()
const byId=new Map()
for(const {items} of subjectGroups){
  for(const entry of items){
    const {category,ids}=entry
    assert(!subjects.has(category),'Duplicate subject '+category)
    assert(ids.length>=3,'Each guide needs two related guides in '+category)
    subjects.set(category,entry)
    for(const id of ids){
      assert(!byId.has(id),'Two subjects for '+id)
      byId.set(id,category)
    }
  }
}

export function subjectFor(id){
  const category=byId.get(id)
  assert(category,'Add '+id+' to src/subjects.mjs')
  return category
}

export function checkSubjects(catalog){
  const ids=new Set(catalog.map(item=>item.id))
  assert.equal(ids.size,catalog.length,'Duplicate guide ID')
  for(const id of byId.keys())assert(ids.has(id),'No guide for subject entry '+id)
  for(const item of catalog)assert.equal(item.category,subjectFor(item.id),item.id)
}
