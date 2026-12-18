// The field after the number names a related visual tutorial in visual-readings.json.
// A dash uses the actual source section or figure linked beside this exercise.
export const comparisons=new Map(`
3 gpt2 Find the masked attention pattern in GPT-2. Which positions can the original GPT use to predict the next word?
4 attention Trace a decoder query to the encoder’s keys. Then trace it to earlier output tokens. The two routes use different masks.
5 bert Look at the masked word in the BERT example. Imagine erasing a different word each time the same sentence comes back.
8 - Compare the test cases with the problem statement. Which behavior could pass those tests while still violating the request?
9 dpo Follow the winning answer and its rejected partner. Locate the separate reward model that InstructGPT trains before policy optimization.
10 scaling Look at the smaller runs that inform a scaling curve. Mark where a prediction for the largest run would sit beyond the observations.
11 - Find the point at which a written safety rule enters the training process. Which input will the deployed model still need?
14 scaling Compare the smooth trend in language modeling loss with the score on a single task. The two vertical axes measure different things.
15 - Follow one set of predictions as the scoring rule changes. Which information does exact matching discard?
16 chinchilla Trace the training tokens assigned to a model at one compute budget. Which of those tokens would be repeats if the supply of fresh text ran out?
17 chinchilla Look at how the preferred model size changes with the training budget. Consider how the choice changes if the model must serve many more predictions later.
18 dpo Identify the preference pair. In Llama 2, ask whether the rating rewards a helpful response or a safe one.
19 scaling Trace the lowest loss attainable along each fixed compute budget. Those points help choose how to divide the next training run between model size and data.
20 attention Start with a single row of attention scores. Slide a short window across it and notice which older positions become unreachable in one layer.
21 - Count the routes that receive weight for a single token. Then compare that count with the total number of available experts.
22 attention Identify the keys and values associated with old positions. Which information would you need to recover from one stored latent vector?
23 - Identify the pieces of work that can run at once. A shorter wait for communication changes elapsed time without deleting model layers.
24 - Read the horizontal axis as training progress. Compare how the evaluation score changes with how much reasoning the model generates.
25 cot Find the worked reasoning in the prompt example. Qwen3 also lets the user influence whether the model spends tokens working through the answer.
26 attention Follow the scores just before the softmax. Soft-capping changes how far an extreme score can pull away from its neighbors.
27 attention Locate the large matrix between the query–key product and the value product. FlashAttention computes parts of that matrix only when needed.
28 attention Trace one query row to its output. Which quantities would two workers have to combine if they split the row across keys?
29 attention Count the query, key and value projections in the multi-head example. Keep the queries separate while sharing keys and values within a group.
30 - Trace each vector from its original direction to its rotated one. Move both positions equally and check what happens to their angular difference.
31 - Follow the recurrent state through one input. Look for the quantities computed from the current token that control what enters and leaves that state.
32 attention Pick one block of queries. Follow the information it needs from keys and values as each new block reaches its device.
33 bert Find the two directions of context in the masked-word example. A local layer keeps both directions but limits how far each one can reach.
34 dpo Track two answers to the same prompt. Which reward signal could prefer an answer that gives less information to a risky request?
35 - Locate the written principle used to critique a draft. Then find where model-generated comparisons change later training.
37 ppo Find the ratio comparing the current and old policies. GRPO also needs an advantage, which it estimates from other answers to the same prompt.
38 dpo Trace the source of the losing answer in a preference pair. In SPIN the current model supplies its own competing response.
39 ppo Inspect both boundaries of the clipping region. What changes if only the upper boundary moves farther from one?
40 - Compare scoring the final answer with scoring each line. Find the earliest place a faulty solution could be detected.
42 cot Locate the examples in the illustrated prompt. What information disappears when only a short instruction to reason remains?
43 cot Trace one chain of intermediate results. At which point could a second candidate be worth keeping until a later check?
44 cot Cover the intermediate steps and compare only the proposed final answers. Different paths can vote for the same outcome.
46 - Locate a technique you use in the taxonomy. Which of its neighboring techniques could you test without changing the task?
47 - Follow the score for one level of problem difficulty as the budget changes. Repeat at another difficulty before choosing a search strategy.
48 - Find the return arrow from accepted explanations to training. Which attempted explanations get a second chance with an answer hint?
50 lora Separate the frozen weights from the update path. Identify which storage cost falls when the frozen part uses fewer bits.
51 lora Trace direction and magnitude separately in the weight diagram. Which part changes if you turn a vector without stretching it?
52 attention Locate the key and value rows. Imagine inserting learned rows before the positions occupied by the example.
53 lora Mark the trainable matrices in the adapter. Then compare their placement with methods that add new positions to attention.
54 lora Identify the small trainable update. Which other settings must stay fixed for a fair comparison between two fine-tuning runs?
56 word2vec Look at the distance between two vectors. The benchmark changes what counts as a good neighbor from task to task.
57 word2vec Trace one word to its vector. For late interaction, keep a vector for each contextualized token and find its best partner separately.
58 rag Find the point where passages enter the generator. Compare this evidence with a set of reports summarizing communities in a graph.
59 rag Separate the retrieved passages from the generated answer. Which comparison would catch a true statement unrelated to the question?
60 rag Follow the retriever’s output into the generator. Mark the extra decisions needed to skip retrieval or reject weak support.
61 - Trace a claim back to its apparent support. Ask whether the evidence actually entails the statement or simply shares its vocabulary.
62 react Find where an observation enters the model’s context. Toolformer evaluates whether the inserted result helps predict the text that follows.
63 react Trace action and observation around one cycle. Voyager adds a library so a verified behavior can be retrieved in another cycle.
64 rag Identify what sits outside the prompt. What operation would let a reader revise a stored fact instead of only retrieving it?
65 - Locate the issue, the initial repository state and the tests. Which of these establishes whether a proposed repair succeeds?
66 react Follow one action into the environment and examine the returned observation. What would change if the tool showed a smaller part of a file?
67 - Compare who chooses the next operation in a fixed chain and in the agent loop. Locate where a person could inspect a result.
68 - Trace a remembered event into a later plan. Look for the separate operation that turns several observations into a broader reflection.
69 gpt2 Look at the tokens available before each prediction. Consider how rearranging a suffix into the prefix lets a causal model fill a gap.
70 gpt2 Trace the earlier context a generated token can use. What changes when related source files are presented together in a useful order?
71 - Find the transition from generated candidates to submissions. Which tests can eliminate a candidate without identifying the correct solution?
72 - Track which data enters each training stage. Look for the change from learning code patterns to answering explicit requests.
73 react Follow the model’s action into a tool. A failed test can become a concrete observation for the next proposed program.
75 flamingo Find where image features enter the language model. Compare a learned projection with a separate cross-attention pathway.
76 clip Compare pairing a whole image with a caption to reasoning over a mixture of visual and written information in one input.
77 vit Trace one patch from a page into the visual encoder. Keep that patch representation available so an individual query token can select it.
78 vit Count the patches along the width and height of the input. Which counts change if the image becomes wider at the same patch size?
79 - Follow one description or pointing example into training. What extra information does a location provide beyond an object’s name?
80 attention Find the score matrix before normalization. Place a larger penalty on each successively more distant key and compare two heads with different slopes.
81 - Separate the curve for next-token surprise from the passkey result. Which measurement actually requires returning one specific distant fact?
82 - Follow a submitted question through both review steps. Which answers cause the question to return to its author for revision?
83 - Locate the cases where the paired scores agree. Agreement alone leaves open the possibility that both answers are wrong.
84 - Track the requested turn through the conversation. How would you distinguish selecting the wrong occurrence from copying the right occurrence incorrectly?
85 cot Locate the generated intermediate steps. Which could receive a reward while training, and which consume extra time only when answering?
86 - Locate the components that affect training and those used during inference. Which could you change while keeping model weights fixed?
87 - Find where the model tries to stop. Compare ending the response there with extending the available reasoning budget.
88 - Follow the relationship between response length and performance. Compare a long reasoning trace with a model trained to produce a shorter one.
89 - Look at how the examples are chosen. Which control would separate the effect of the selection process from the effect of dataset size?
90 - Compare two reasoning paths reaching the same answer. Check how a length-dependent reward can rank the two paths differently.
91 - Follow the error introduced by rounding a weight. Locate where the algorithm adjusts the weights still waiting to be rounded.
92 - Identify the channels activated most strongly by the calibration data. Look for how scaling those channels changes the effect of rounding.
93 - Follow a request’s logical blocks to their physical locations. Adjacent tokens can occupy different regions of memory.
94 gpt2 Find the next-token distribution of the large model. A smaller proposer can draft several guesses before the larger model verifies them.
95 gpt2 Trace a single next-token prediction. What extra guesses become possible if different heads predict farther ahead from the same state?
96 - Compare the document collections before and after each filtering decision. Check what the authors measure to decide whether a filter helped.
97 gpt3 Find the examples placed before a test question. What would you hold constant when comparing scores across different subjects?
98 - Look at how the benchmark separates expert and non-expert responses. Which evidence would help distinguish a hard question from an ambiguous one?
99 - Identify the verifiable requirements in the instruction. Which ones can be tested separately, and when does the entire response pass?
100 - Trace one colored cell from the demonstration input to the output. Apply the same transformation to a test grid with a different color.
`.trim().split('\n').map(line=>{
 const [n,related,...words]=line.split(' ')
 return [Number(n),{related,lesson:words.join(' ')}]
}))
