# Primary-source notes for the decodeLLMs fairness and graph guides

The catalog follows the year of each paper in the source list. GCN, GAT and Model Cards use the initial arXiv years. Their PDFs display the subsequent ICLR 2017, ICLR 2018 and FAT* 2019 conference dates. Datasheets uses its initial 2018 arXiv year and draws on the updated journal-version manuscript and its appendix.

## Gender Shades

Joy Buolamwini and Timnit Gebru, *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*, Proceedings of Machine Learning Research 81, 2018. [Paper and PDF](https://proceedings.mlr.press/v81/buolamwini18a.html)

- Sections 3.3–3.5, PDF pp. 5–7, describe construction of the Pilot Parliaments Benchmark (PPB), selection of six countries, official photographs, Fitzpatrick skin type annotation and binary labels reflecting perceived gender. Table 2 breaks down 1,270 subjects by intersecting categories. Table 3 supplies the dataset-composition figure. Adience was 86.2% lighter and 13.8% darker. IJB-A was 79.6% lighter and 20.4% darker. PPB was 53.6% lighter and 46.4% darker (681 and 589 subjects).
- Section 4.2, PDF p. 8, dates the evaluations to April and May 2017. Table 4, p. 9, supplies error rates for every service and the four intersectional partitions. For the darker female and lighter male groups, the audit measured 20.8% and 0.0% for Microsoft, 34.5% and 0.8% for Face++, and 34.7% and 0.3% for IBM. IBM’s overall error was 12.1%. The largest paired gap was 34.4 percentage points.
- Section 3.4 discusses limitations of the labels. Section 4.4 and Table 5 examine whether the error pattern persists in the South African subset. The guide’s kiosk example illustrates the weighting and cross-tabulation, and it uses fictional labels and values.

## Datasheets for Datasets

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III and Kate Crawford, *Datasheets for Datasets*, first arXiv posting 2018, revised journal manuscript 2021. [Paper](https://arxiv.org/abs/1803.09010)

- Section 2, PDF pp. 3–4, describes how the authors tested questions on existing datasets and refined them after feedback from researchers, product teams and lawyers. Section 3 gives seven groups of questions spanning motivation, composition, collection, preprocessing/cleaning/labeling, uses, distribution and maintenance. Section 3.4 asks about preparation, raw data and preparation software. Section 3.7 asks who maintains the dataset and how updates are communicated.
- Appendix Figures 1–4, PDF pp. 15–18, comprise an example datasheet for Pang and Lee’s movie-review polarity dataset. Figure 2 documents the extraction of reviews with identifiable stars and an author cap. Collection time is unknown to the datasheet authors. Figure 3 documents the five-star conversion, removal of explicit ratings from model inputs, and dropping middle and unlabeled reviews. It gives the distinct four-star rule and notes issues with half-star extraction. The trail camera and its example curation decisions are fictional.

## Model Cards for Model Reporting

Margaret Mitchell, Simone Wu, Andrew Zaldivar, Parker Barnes, Lucy Vasserman, Ben Hutchinson, Elena Spitzer, Inioluwa Deborah Raji and Timnit Gebru, *Model Cards for Model Reporting*, arXiv 2018 and FAT* 2019. [Paper](https://arxiv.org/abs/1810.03993)

- Section 4 and Figure 1, PDF p. 3, list nine proposed report sections, including model details, intended use, factors, metrics, evaluation data, training data and quantitative analyses. Sections 4.3–4.5 discuss lighting, instruments, evaluation conditions, error metrics and uncertainty. Section 4.4 explicitly proposes making the effects of threshold changes visible with a slider in a digital card.
- Figure 2, PDF p. 7, is a proof-of-concept CelebA smile-detection card showing four error rates and bootstrap intervals, split by labels and intersections. Section 5.2 and Figure 3, PDF pp. 6 and 8, compare Perspective API toxicity model v1 and v5 using synthetic Identity Phrase Templates and pinned AUC. Figure 3’s early version has lower values for several terms, including “lesbian,” “gay” and “homosexual,” as discussed in Section 5.2. The card states that synthetic templates cover a narrow set of comments. The guide illustrates this study design with no measured values inferred from charts. All warehouse scores and outcomes are fictional.

## Semi-Supervised Classification with Graph Convolutional Networks

Thomas N. Kipf and Max Welling, *Semi-Supervised Classification with Graph Convolutional Networks*, arXiv 2016 and ICLR 2017. [Paper](https://arxiv.org/abs/1609.02907)

- Equation 8, PDF p. 3, uses symmetric normalization after adding identity self-loops. For an unweighted edge the contribution factor is the reciprocal square root of the product of endpoint degrees, counting self-loops. Equation 9 on p. 3 stacks two layers. Equation 10 and Figure 1 on p. 4 show supervision over known training labels and shared graph structure across layers. The guide’s toy citations and active-node illustrations teach reach and normalization.
- Table 1, p. 5, gives Cora’s 2,708 nodes, 5,429 links and seven topics. The citation paragraph, p. 6, says 20 labels per class and all feature vectors are available for training. Table 2, p. 7, reports fixed-split Cora accuracy of 75.7% for the best Planetoid variant and 81.5% for GCN. Random splits give 80.1 ± 0.5% for the GCN. The study’s fixed-split results use 100 random weight initializations.

## Inductive Representation Learning on Large Graphs

William L. Hamilton, Rex Ying and Jure Leskovec, *Inductive Representation Learning on Large Graphs*, NeurIPS 2017. [Paper](https://arxiv.org/abs/1706.02216)

- Figure 1, PDF p. 2, illustrates sampling and aggregation in the neighborhood of a target node. Algorithm 1, p. 4, aggregates neighbors’ prior-layer representations, concatenates the result with the target’s prior features, applies a learned transformation and normalizes. Sections 3.1–3.3, pp. 4–6, describe fixed-size uniform samples and mean, LSTM and pooling variants. The toy guide omits the learned transformation and normalization arithmetic so the mean is directly visible.
- Section 4.1 and Table 1, p. 7, describe the Reddit task. The graph includes 232,965 posts from 50 communities and links posts with a shared commenter. Training uses the first 20 days of September 2014, with later posts split between validation and testing. Table 1 lists Reddit micro-F1 0.585 using raw features and 0.950 for supervised GraphSAGE-mean. Figure 2B and Section 4.3 describe sensitivity to sample size for the citation task and diminishing gains at larger samples.

## Graph Attention Networks

Petar Veličković, Guillem Cucurull, Arantxa Casanova, Adriana Romero, Pietro Liò and Yoshua Bengio, *Graph Attention Networks*, arXiv 2017 and ICLR 2018. [Paper](https://arxiv.org/abs/1710.10903)

- Section 2.1, Equations 1–4 and Figure 1, PDF pp. 2–4, describe shared feature transformations, pair scoring, masked neighborhoods including the receiving node, softmax within the neighborhood and weighted aggregation. Equations 5–6 concatenate independent heads internally and average at the final prediction layer when it uses multiple heads. Rail station features, raw scores and head outputs are a toy calculation applying Equations 2 and 4.
- Section 3.1 and Table 1, PDF pp. 5–6, give the citation split and the protein interaction split of 20 train, two validation and two test graphs. Table 2, p. 8, gives Cora accuracy 83.0 ± 0.7% versus 81.5% for the earlier GCN and Pubmed 79.0% for both. Table 3 gives PPI micro-F1 0.768 for the adjusted GraphSAGE comparator, 0.934 ± 0.006 for constant-attention GAT, and 0.973 ± 0.002 for learned-attention GAT.
