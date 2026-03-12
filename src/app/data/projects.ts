// Placeholder image - replace with actual project images
const ragFrameworkImage = 'https://images.unsplash.com/photo-1589254065878-42c9da997008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2ljZSUyMHJlY29yZGluZyUyMG1pY3JvcGhvbmV8ZW58MXx8fHwxNzY3ODQ0NTAyfDA&ixlib=rb-4.1.0&q=80&w=1080';
const aiCallCenterImage = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxsJTIwY2VudGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Njc4MjU3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080';

export interface Project {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
  overview: string;
  sections: {
    title: string;
    content: string;
  }[];
  gallery: string[];
  stats?: {
    label: string;
    value: string;
  }[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Multi-Index RAG– Agentic AI Retrieval Framework',
    tagline: 'Intelligent multi-index retrieval system for scalable agentic AI applications',
    description: 'Built a flexible Agentic AI retrieval framework using LangChain to route queries across BM25, dense vector, SQL, and code indexes with contextual bandit-based optimization',
    image: ragFrameworkImage,
    tags: ['LangChain', 'RAG', 'Agentic AI', 'BM25', 'Vector Search', 'SQL', 'Contextual Bandits', 'LinUCB', 'REINFORCE', 'REST APIs', 'Information Retrieval', 'Evaluation Pipelines'],
    github: 'https://github.com',
    live: 'https://example.com',
    overview: 'A highly flexible and scalable multi-index retrieval framework designed for agentic AI systems that need to dynamically choose the best retrieval strategy per query. Instead of relying on a static retrieval pipeline, this system uses LangChain-based orchestration to intelligently route user queries across sparse lexical search (BM25), dense vector retrieval, SQL databases, and code indexes. The routing decision is formulated as a sequential decision problem and optimized using contextual bandits such as LinUCB and REINFORCE, balancing retrieval quality against compute cost. The framework improved Hit@5 by approximately 10–15% and reduced latency by 20–30% over static baselines, while exposing retrieval services through RESTful APIs and modular evaluation pipelines for rapid experimentation and production deployment.',
    sections: [
      {
        title: 'The Challenge',
        content: 'Modern RAG systems often rely on a single retrieval method or a fixed retrieval stack, which creates major inefficiencies when handling diverse query types. Semantic questions may benefit from dense vector search, keyword-heavy queries perform better with BM25, structured requests require SQL access, and code-related prompts need specialized code indexes. Static retrieval pipelines frequently over-compute, increase latency, and fail to consistently return the most relevant results. The challenge was to build a retrieval system that could intelligently adapt its strategy per query while optimizing both answer quality and infrastructure cost.',
      },
      {
        title: 'The Solution',
        content: 'Designed a multi-index Agentic AI retrieval framework using LangChain to orchestrate dynamic routing across BM25, dense vector, SQL, and code retrieval backends. Instead of hardcoding retrieval rules, modeled query routing as a sequential decision problem and applied contextual bandit approaches—including LinUCB and REINFORCE—to learn which retrieval path yields the best tradeoff between relevance and efficiency. Built the framework to be modular and extensible, allowing rapid experimentation with new routing policies, retrieval combinations, and evaluation metrics while serving results through production-ready RESTful APIs.',
      },
      {
        title: 'Technical Implementation',
        content: '• Multi-Index Retrieval: Integrated heterogeneous retrieval backends including BM25 for lexical matching, dense vector search for semantic retrieval, SQL querying for structured data, and code indexes for developer-focused prompts\n\n• Agentic Routing Layer: Used LangChain to build a routing controller that selects retrieval strategies dynamically based on query features and context\n\n• Sequential Decision Optimization: Framed retrieval selection as a contextual bandit problem and implemented LinUCB and REINFORCE-based policies to optimize relevance vs. compute cost\n\n• Performance Engineering: Reduced end-to-end latency through lightweight routing heuristics, selective index invocation, and efficient backend orchestration\n\n• API Infrastructure: Exposed retrieval capabilities via RESTful APIs for easy integration with downstream LLM agents and production applications\n\n• Evaluation Framework: Built modular evaluation pipelines to benchmark routing policies across Hit@K, latency, cost, and retrieval consistency, enabling rapid experimentation and ablation testing',
      },
      {
        title: 'Results & Impact',
        content: 'The adaptive retrieval framework delivered a measurable improvement over static baselines, increasing Hit@5 by approximately 10–15% while reducing latency by 20–30%. By dynamically choosing the most appropriate retrieval index per query, the system improved both answer relevance and computational efficiency, making it well-suited for real-world agentic AI workloads. The modular architecture and evaluation tooling enabled fast iteration across routing strategies, creating a strong foundation for production-grade RAG systems that must balance retrieval quality, speed, and cost at scale.',
      },
    ],
    gallery: [
      ragFrameworkImage,
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBkYXRhfGVufDF8fHx8MTc2NzgyNTcxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njc4MjU3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwc2NyZWVufGVufDF8fHx8MTc2NzcyMjEzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    stats: [
      { label: 'Hit@5 Improvement', value: '+10–15%' },
      { label: 'Latency Reduction', value: '20–30%' },
      { label: 'Retrieval Indexes', value: '4 Types' },
      { label: 'Routing Policy', value: 'Bandit-Based' },
    ],
  },
  {
    id: 2,
    title: 'Understanding Disease Heterogeneity',
    tagline: 'Performed EDA and multivariate analysis on 50K+ synthetic ALS patient records',
    description: 'Data science project analyzing synthetic ALS patient data to identify disease subtypes using dimensionality reduction and clustering techniques',
    image: 'https://images.unsplash.com/photo-1758691462668-046fd85ceac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZGF0YSUyMGFuYWx5c2lzJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njc4NDQzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'PCA', 'Autoencoders', 'K-Means Clustering', 'Plotly', 'Data Visualization'],
    github: 'https://github.com',
    live: 'https://example.com',
    overview: 'A data science project analyzing synthetic ALS (Amyotrophic Lateral Sclerosis) patient data to identify distinct disease subtypes and progression patterns. Working with the Critical Path Institute (C-Path), this analysis processed 50,000+ patient records with 120 clinical features to uncover hidden patient subgroups that could inform personalized treatment strategies. Applied advanced dimensionality reduction techniques (PCA and autoencoders) to distill complex medical data into 22 key features while retaining 93% of variance, then used unsupervised learning to cluster patients into clinically meaningful groups. Built interactive Plotly dashboards enabling clinicians and researchers to explore patient clusters, understand feature importance, and gain actionable insights for precision medicine in neurodegenerative diseases.',
    sections: [
      {
        title: 'The Challenge',
        content: 'ALS presents with significant heterogeneity—patients experience vastly different disease trajectories, symptom profiles, and treatment responses, making it difficult to predict outcomes or tailor interventions. With 120 clinical features spanning demographics, genetics, symptoms, and biomarkers across 50,000+ synthetic patient records, identifying meaningful patient subgroups manually was impractical. The challenge was to reduce this high-dimensional complexity while preserving critical clinical patterns, then discover statistically valid patient clusters that could translate into actionable clinical insights without losing interpretability for medical professionals.',
      },
      {
        title: 'The Solution',
        content: 'Implemented a comprehensive unsupervised learning pipeline combining dimensionality reduction and clustering techniques. Applied both linear (PCA) and non-linear (autoencoders) dimensionality reduction to compress 120 features into 22 essential components while maintaining 93% of the original variance. Validated the reduced feature space through explained variance analysis and reconstruction error metrics. Used multiple clustering algorithms—K-means for computational efficiency and hierarchical clustering for dendrogram-based insights—to identify distinct patient subgroups. Validated cluster quality using silhouette scores (>0.71), indicating strong, well-separated clusters. Developed interactive Plotly dashboards to visualize cluster characteristics, feature distributions, and patient trajectories, making complex analytical results accessible to non-technical clinical stakeholders.',
      },
      {
        title: 'Technical Implementation',
        content: '• Exploratory Data Analysis: Conducted comprehensive EDA on 50K+ synthetic ALS records, analyzing feature distributions, correlations, missing data patterns, and statistical relationships across 120 clinical variables\n\n• Feature Engineering: Standardized features, handled missing values, encoded categorical variables, and created derived features relevant to disease progression\n\n• Dimensionality Reduction: Applied PCA for linear feature reduction with variance analysis, built autoencoder neural networks for non-linear feature compression, reduced feature space from 120 to 22 dimensions preserving 93% variance\n\n• Clustering Analysis: Implemented K-means with elbow method and silhouette analysis for optimal cluster selection, applied hierarchical clustering with dendrograms for cluster relationship visualization, achieved silhouette scores >0.71 indicating distinct, well-separated patient groups\n\n• Visualization & Reporting: Developed interactive Plotly dashboards with cluster visualizations, feature importance plots, patient distribution heatmaps, and statistical summaries for clinical interpretability',
      },
      {
        title: 'Results & Impact',
        content: 'Successfully identified clinically meaningful patient subgroups with strong statistical validity (silhouette score >0.71), demonstrating clear separation between disease subtypes. The dimensionality reduction preserved 93% of variance while reducing computational complexity by 82%, making the analysis scalable and efficient. The 22 key features identified provide a focused set of biomarkers and clinical indicators for future ALS research. Interactive dashboards enabled C-Path researchers and clinicians to explore patient clusters, understand subgroup characteristics, and identify potential targets for personalized treatment strategies. This work supports precision medicine approaches in ALS by providing data-driven evidence of disease heterogeneity and actionable patient stratification for clinical trial design and therapeutic development.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1758691462668-046fd85ceac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZGF0YSUyMGFuYWx5c2lzJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njc4NDQzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1719938073286-437141b562e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njc4MzU5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    stats: [
      { label: 'Patient Records', value: '50,000+' },
      { label: 'Clinical Features', value: '120' },
      { label: 'Variance Retained', value: '93%' },
      { label: 'Patient Clusters', value: '5' },
    ],
  },
  
    {
      id: 3,
      title: 'AI Call Center with Real-Time Voice Cloning',
      tagline: 'Production-grade real-time conversational AI platform for human-like voice interactions',
      description: 'Built an end-to-end AI call center system integrating ASR, LLM dialogue management, and neural TTS with real-time voice cloning, achieving <100ms response latency and 10× real-time throughput',
      image: aiCallCenterImage,
      tags: ['ASR', 'LLM', 'OpenAI API', 'Prompt Engineering', 'PyTorch', 'FastSpeech2', 'HiFi-GAN', 'GE2E', 'Voice Cloning', 'Speech Synthesis', 'Streaming APIs', 'Docker', 'Real-Time Inference', 'Conversational AI'],
      github: 'https://github.com',
      live: 'https://example.com',
      overview: 'A production-grade conversational AI platform built to simulate human-like call center interactions in real time. The system combines automatic speech recognition (ASR), LLM-powered dialogue management using the OpenAI API, and neural text-to-speech with real-time voice cloning into a unified low-latency pipeline. Designed for seamless user experience, the platform processes spoken input, generates context-aware responses, and returns natural-sounding synthesized speech in a cloned voice with end-to-end latency under 100ms. Back-end inference services were built with streaming APIs and optimized for 10× real-time throughput, then containerized with Docker for scalable deployment. Systematic error analysis across ASR, LLM, and TTS stages further improved reliability and response quality, making the platform suitable for real-world voice automation and AI customer support applications.',
      sections: [
        {
          title: 'The Challenge',
          content: 'Traditional call center automation systems often feel robotic, suffer from noticeable latency, and break down when speech recognition, language understanding, or speech synthesis fails in sequence. Building a truly human-like AI call experience required solving multiple hard problems simultaneously: low-latency speech recognition, context-aware conversational reasoning, natural response generation, and high-fidelity speech synthesis in a personalized cloned voice. The challenge was not only achieving strong individual model performance, but integrating these components into a single production-grade real-time pipeline with robust user experience under real-world conditions.',
        },
        {
          title: 'The Solution',
          content: 'Designed and implemented a unified conversational AI architecture that combines ASR, LLM dialogue management, and neural TTS with voice cloning into a tightly optimized real-time system. Used OpenAI API–based LLM orchestration with targeted prompt engineering to generate contextually appropriate responses, then synthesized speech using a GE2E speaker encoder, FastSpeech2 acoustic model, and HiFi-GAN vocoder for natural, personalized audio output. Built streaming back-end inference services to minimize response delays, containerized the platform with Docker for scalable deployment, and conducted systematic error analysis across ASR, LLM, and TTS failure modes to improve robustness and overall user experience quality.',
        },
        {
          title: 'Technical Implementation',
          content: '• Speech Recognition Pipeline: Integrated ASR to transcribe live user speech with low latency, enabling continuous conversational turn-taking in real time\n\n• Dialogue Management: Built LLM-based response generation using the OpenAI API with prompt engineering for contextual, coherent, and task-oriented call center interactions\n\n• Real-Time Voice Cloning: Implemented a neural TTS stack using GE2E speaker embeddings, FastSpeech2 spectrogram synthesis, and HiFi-GAN waveform generation for personalized, natural-sounding responses\n\n• Streaming Inference Services: Developed back-end inference services with streaming APIs to reduce end-to-end response delay and support fluid voice interactions\n\n• Performance Optimization: Tuned model serving and pipeline orchestration to achieve <100ms end-to-end latency and 10× real-time throughput for production-grade responsiveness\n\n• Deployment & Reliability: Containerized the full system with Docker and performed structured error analysis across ASR, LLM, and TTS components to identify bottlenecks, reduce failure cascades, and improve UX quality',
        },
        {
          title: 'Results & Impact',
          content: 'The platform achieved under 100ms end-to-end response time while sustaining 10× real-time throughput, enabling natural-feeling, low-latency voice conversations suitable for AI call center scenarios. By combining speech recognition, LLM reasoning, and high-fidelity neural speech synthesis in a single production-oriented architecture, the system delivered a significantly more human-like user experience than traditional voice bots. The systematic cross-component error analysis improved reliability across the entire pipeline, making the platform a strong foundation for scalable customer support automation, virtual agents, and real-time voice AI products.',
        },
      ],
      gallery: [
        aiCallCenterImage,
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxsJTIwY2VudGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Njc4MjU3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njc4MjU3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1516116216624-53e697fedbea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwc2NyZWVufGVufDF8fHx8MTc2NzcyMjEzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
      stats: [
        { label: 'Response Latency', value: '<100ms' },
        { label: 'Throughput', value: '10× Real-Time' },
        { label: 'AI Pipeline', value: 'ASR + LLM + TTS' },
        { label: 'Deployment', value: 'Dockerized' },
      ],
    },
  {
    id: 4,
    title: 'Global Stock Index Prediction and Volatility Analysis',
    tagline: 'ML-powered forecasting system for NASDAQ, NYSE, Nikkei, and NIFTY indices',
    description: 'Advanced financial forecasting using XGBoost to predict global stock indices with 94% accuracy and market regime detection',
    image: 'https://images.unsplash.com/photo-1579226905180-636b76d96082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMGZpbmFuY2lhbCUyMGNoYXJ0c3xlbnwxfHx8fDE3Njc4NDUxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Python', 'XGBoost', 'Machine Learning', 'Time-Series', 'Financial Analysis', 'ARIMA', 'Feature Engineering', 'Plotly', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com',
    live: 'https://example.com',
    overview: 'A comprehensive financial forecasting system that predicts major global stock indices (NASDAQ, NYSE, Nikkei, NIFTY) and analyzes market volatility patterns to support data-driven investment strategies. Leveraging advanced machine learning techniques, particularly XGBoost regression, this project achieved 94% accuracy (R² = 0.94) in predicting index movements while outperforming traditional time-series models like ARIMA by 18% in prediction error. The system identifies distinct market regimes (bull, bear, high volatility periods) through unsupervised learning and provides long-term trend projections through 2030. By combining predictive modeling with volatility analysis and regime detection, this tool empowers investors and financial analysts with actionable insights for risk-aware portfolio management and strategic decision-making across diverse global markets.',
    sections: [
      {
        title: 'The Challenge',
        content: 'Financial markets are notoriously complex and volatile, influenced by countless factors including economic indicators, geopolitical events, market sentiment, and global interconnectedness. Predicting stock index movements with traditional statistical methods like ARIMA often fails to capture non-linear relationships and complex patterns in market data. Investors and analysts needed a more accurate forecasting system that could handle multiple global indices simultaneously (NASDAQ, NYSE, Nikkei, NIFTY), identify when markets shift between different behavioral regimes, and provide long-term trend insights that account for volatility patterns. The challenge was to build a robust predictive model that significantly outperforms classical approaches while also detecting market regime changes and projecting trends years into the future for strategic investment planning.',
      },
      {
        title: 'The Solution',
        content: 'Developed an end-to-end machine learning pipeline using XGBoost, a gradient boosting algorithm well-suited for capturing non-linear patterns in financial time series. Engineered comprehensive features including technical indicators (moving averages, RSI, MACD), lagged values, volatility metrics, and cross-market correlations across four major global indices. The XGBoost model achieved R² = 0.94, explaining 94% of index variance, and reduced RMSE by 18% compared to baseline ARIMA models, demonstrating superior predictive accuracy. Implemented unsupervised learning techniques to identify distinct market regimes—detecting periods of stable growth, high volatility, and bearish trends. Extended forecasts through 2030 using rolling predictions and ensemble methods, incorporating volatility estimates to provide confidence intervals around projections. Developed interactive visualizations showing historical performance, regime transitions, predicted trends, and volatility bands, enabling analysts to make informed, risk-aware investment decisions across global markets.',
      },
      {
        title: 'Technical Implementation',
        content: '• Data Collection & Preprocessing: Gathered historical daily price data for NASDAQ, NYSE, Nikkei, and NIFTY indices, handled missing values, outliers, and market holidays across different time zones, normalized data and created stationary features for time-series analysis\n\n• Feature Engineering: Created 50+ technical indicators including moving averages (SMA, EMA), momentum indicators (RSI, MACD), volatility measures (Bollinger Bands, ATR), engineered lagged features (1-day, 7-day, 30-day returns), computed cross-market correlations and sentiment-derived features, built calendar features (day-of-week, month, quarter effects)\n\n• Model Development: Implemented XGBoost regression with hyperparameter tuning (learning rate, max depth, n_estimators), used time-series cross-validation to prevent data leakage, achieved R² = 0.94 and 18% lower RMSE than ARIMA baseline, applied feature importance analysis to identify key predictive factors\n\n• Market Regime Identification: Applied clustering algorithms (K-means, Hidden Markov Models) to detect market states, classified periods into bull, bear, and high-volatility regimes, analyzed regime transition probabilities and duration patterns\n\n• Volatility Analysis: Calculated rolling volatility and GARCH models for risk estimation, generated prediction intervals accounting for uncertainty, identified volatility clusters and structural breaks\n\n• Long-Term Forecasting: Extended predictions through 2030 using iterative forecasting, incorporated economic scenarios and volatility adjustments, created trend visualizations with confidence bands\n\n• Visualization & Reporting: Built interactive dashboards using Plotly/Matplotlib showing predictions vs actuals, visualized market regimes with color-coded timelines, created comparative charts across all four indices',
      },
      {
        title: 'Results & Impact',
        content: 'The XGBoost model achieved exceptional predictive accuracy with R² = 0.94, explaining 94% of variance in global index movements—a significant improvement over traditional methods. Most notably, the model reduced prediction error (RMSE) by 18% compared to ARIMA, demonstrating the power of machine learning for financial forecasting. Successfully identified distinct market regimes across different economic periods, providing valuable context for understanding market behavior and risk. The long-term projections through 2030, combined with volatility-aware confidence intervals, offer strategic insights for multi-year investment planning and portfolio allocation. This system enables investors to make data-driven decisions backed by quantitative analysis, understand when markets are transitioning between regimes, and adjust strategies based on predicted volatility patterns. The comparative analysis across NASDAQ, NYSE, Nikkei, and NIFTY also reveals cross-market dynamics and diversification opportunities in global portfolios.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1579226905180-636b76d96082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMGZpbmFuY2lhbCUyMGNoYXJ0c3xlbnwxfHx8fDE3Njc4NDUxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1719938073286-437141b562e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njc4MzU5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    stats: [
      { label: 'R² Score', value: '0.94' },
      { label: 'RMSE Improvement', value: '18%' },
      { label: 'Global Indices', value: '4' },
      { label: 'Forecast Horizon', value: '2030' },
    ],
  },
];
