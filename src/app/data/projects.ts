// Placeholder image - replace with actual project images
const voiceCloningImage = 'https://images.unsplash.com/photo-1589254065878-42c9da997008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2ljZSUyMHJlY29yZGluZyUyMG1pY3JvcGhvbmV8ZW58MXx8fHwxNzY3ODQ0NTAyfDA&ixlib=rb-4.1.0&q=80&w=1080';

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
    title: 'Real time voice cloning',
    tagline: 'Real-time data visualization platform for modern businesses',
    description: 'Developed an end-to-end voice cloning system using GE2E speaker encoder, FastSpeech2 synthesizer, and HiFi-GAN vocoder',
    image: voiceCloningImage,
    tags: ['PyTorch', 'Deep Learning', 'Transformers', 'GANs', 'Audio Processing', 'Speech Synthesis', 'Contrastive Learning', 'Model Optimization', 'Real-Time Inference'],
    github: 'https://github.com',
    live: 'https://example.com',
    overview: 'An end-to-end deep learning system that clones human voices with high fidelity and minimal latency. The system takes a few seconds of reference audio from any speaker and generates natural-sounding speech in that person\'s voice from arbitrary text input. Built using a three-stage neural pipeline—speaker encoding, speech synthesis, and vocoding—the system processes audio in real-time, achieving sub-100ms inference latency. Trained on 26,000+ utterances from the VCTK dataset with precise phoneme-level alignment, this project demonstrates production-ready performance suitable for interactive applications like virtual assistants, audiobook narration, and real-time voice conversion.',
    sections: [
      {
        title: 'The Challenge',
        content: 'Existing voice cloning systems struggled with two critical issues: achieving natural-sounding speech quality while maintaining real-time performance for production deployment. Traditional systems either produced robotic-sounding output or required several seconds of processing time per utterance, making them impractical for interactive applications. Additionally, capturing and preserving unique speaker characteristics from limited reference audio samples remained a significant technical hurdle..',
      },
      {
        title: 'The Solution',
        content: 'Designed a three-stage neural architecture combining state-of-the-art models: a GE2E (Generalized End-to-End) speaker encoder for extracting robust speaker embeddings, FastSpeech2 synthesizer for generating mel-spectrograms with precise prosody control, and HiFi-GAN vocoder for high-fidelity audio reconstruction. Implemented contrastive learning to improve speaker similarity, sequence-to-sequence modeling for natural speech patterns, and adversarial training to enhance audio quality. Processed the extensive VCTK dataset (26,000+ utterances) with Montreal Forced Aligner (MFA) to ensure accurate phoneme-level alignment.',
      },
      {
        title: 'Technical Implementation',
        content: '• Speaker Encoding: Built GE2E encoder generating 256-dimensional embeddings using contrastive loss to maximize inter-speaker variance while minimizing intra-speaker variance\n\n• Speech Synthesis: Implemented FastSpeech2 with variance adaptors for duration, pitch, and energy prediction, enabling non-autoregressive parallel generation\n\n• Vocoding: Deployed HiFi-GAN with multi-period and multi-scale discriminators for realistic waveform generation\n\n• Pipeline Optimization: Applied mixed-precision training, model quantization, and efficient batching strategies using PyTorch to minimize inference latency\n\n• Data Processing: Utilized MFA for precise phoneme-audio alignment across 26K+ VCTK utterances, creating robust training data for all pipeline stages',
      },
      {
        title: 'Results & Impact',
        content: 'Achieved sub-100ms inference latency with 10× real-time throughput, making the system viable for interactive applications like virtual assistants and real-time dubbing. The 256-dimensional speaker embeddings successfully captured unique voice characteristics from just seconds of reference audio. The complete pipeline demonstrated production-ready performance while maintaining high-fidelity, natural-sounding speech output. This architecture provides a scalable foundation for commercial voice cloning applications requiring both quality and speed.',
      },
    ],
    gallery: [
      voiceCloningImage,
      'https://images.unsplash.com/photo-1737703638422-2cfa152cdcb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBjaGFydHMlMjBncmFwaHN8ZW58MXx8fHwxNzY3ODI1NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1719938073286-437141b562e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njc4MzU5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1753998943619-b9cd910887e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwZWRpdG9yJTIwc2NyZWVufGVufDF8fHx8MTc2NzcyMjEzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    stats: [
      { label: 'Inference Latency', value: '<100ms' },
      { label: 'Voice Similarty Score', value: '93%' },
      { label: 'Audio Samples', value: '26K+' },
      { label: 'Neural Pipeline', value: '3-Stage' },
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
    title: 'Image Diffusion for Synthetic Data Generation',
    tagline: 'DDPM-based generative AI for high-quality synthetic flower images',
    description: 'Implemented Denoising Diffusion Probabilistic Models with attention-enhanced U-Net to generate photorealistic synthetic images for data augmentation',
    image: 'https://images.unsplash.com/photo-1606603008291-5ffa9b830df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGdlbmVyYXRlZCUyMGZsb3dlcnMlMjBhcnRpc3RpY3xlbnwxfHx8fDE3Njc4NDQ3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['PyTorch', 'Deep Learning', 'Diffusion Models', 'Generative AI', 'Computer Vision', 'U-Net', 'Attention Mechanisms', 'Image Processing', 'Data Augmentation', 'Streamlit'],
    github: 'https://github.com',
    live: 'https://example.com',
    overview: 'A generative AI project implementing Denoising Diffusion Probabilistic Models (DDPM) to create high-quality synthetic images for data augmentation. Built on the Oxford Flowers dataset, this system generates photorealistic flower images that expand limited training datasets without manual collection or labeling. The attention-enhanced U-Net architecture with optimized β scheduling and sinusoidal positional embeddings produces diverse, high-fidelity synthetic samples that improved downstream classification tasks by 17%. Deployed through an interactive Streamlit interface, the pipeline enables on-demand synthetic data generation, reducing dataset collection costs by 78% while maintaining image quality and diversity essential for robust computer vision models.',
    sections: [
      {
        title: 'The Challenge',
        content: 'Computer vision models require large, diverse datasets for optimal performance, but collecting and labeling thousands of high-quality images is expensive, time-consuming, and often impractical—especially for rare classes or specialized domains like botanical classification. The Oxford Flowers dataset, while valuable, had limited samples per species, leading to overfitting and poor generalization in classification models. Traditional data augmentation techniques (rotation, flipping, cropping) provided minimal diversity. The challenge was to generate photorealistic, diverse synthetic flower images that could effectively augment the training dataset, reduce data collection costs, and improve model performance without introducing artifacts or unrealistic samples that could degrade classifier accuracy.',
      },
      {
        title: 'The Solution',
        content: 'Implemented a complete Denoising Diffusion Probabilistic Model (DDPM) pipeline using an attention-enhanced U-Net architecture capable of generating high-quality synthetic flower images. The diffusion model learns to reverse a gradual noising process, enabling it to generate diverse, realistic samples from random noise. Enhanced the base U-Net with self-attention mechanisms to capture long-range dependencies and fine-grained floral details crucial for botanical realism. Optimized the training process with carefully tuned β scheduling (controlling noise levels across diffusion steps) and sinusoidal positional embeddings for temporal awareness. This optimization reduced reconstruction error by 21%, ensuring generated images closely matched real data distribution. Deployed an accessible Streamlit web interface allowing users to generate synthetic samples on-demand, successfully reducing dataset collection requirements by 78% while boosting downstream defect classification accuracy by 17%.',
      },
      {
        title: 'Technical Implementation',
        content: '• Model Architecture: Built attention-enhanced U-Net with encoder-decoder structure for noise prediction, integrated multi-head self-attention layers to capture spatial relationships and fine details, implemented residual connections and normalization for stable training\n\n• Diffusion Process: Designed forward diffusion process with Gaussian noise injection over T timesteps, implemented reverse diffusion for iterative denoising from pure noise to realistic images, applied β scheduling (variance schedule) to control noise levels and improve sample quality\n\n• Training Optimization: Utilized sinusoidal positional embeddings to encode timestep information, optimized loss function balancing reconstruction fidelity and generation diversity, reduced reconstruction error by 21% through hyperparameter tuning and architectural improvements\n\n• Data Pipeline: Preprocessed Oxford Flowers dataset with normalization and augmentation, implemented efficient data loading and batching for GPU training, validated generated samples using FID (Fréchet Inception Distance) and visual inspection\n\n• Deployment: Built Streamlit web application for interactive synthetic image generation, enabled user-controlled sampling with adjustable parameters (number of images, diffusion steps), integrated generated synthetic data into downstream classification pipeline\n\n• Validation: Tested synthetic data quality by training defect classification models, achieving 17% accuracy improvement with augmented dataset',
      },
      {
        title: 'Results & Impact',
        content: 'Successfully generated photorealistic synthetic flower images that expanded training datasets by 78%, dramatically reducing data collection costs and labeling effort. The 21% reduction in reconstruction error ensured high-fidelity outputs that maintained botanical accuracy and visual realism. Most significantly, integrating synthetic samples into downstream defect classification tasks improved model accuracy by 17%, demonstrating that generated images effectively enhanced model generalization and robustness. The deployed Streamlit pipeline provides researchers and practitioners an accessible tool for on-demand synthetic data generation, democratizing access to high-quality training data. This project showcases the practical value of diffusion models beyond creative applications—proving their effectiveness for serious data augmentation challenges in computer vision and industrial quality control scenarios.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1606603008291-5ffa9b830df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGdlbmVyYXRlZCUyMGZsb3dlcnMlMjBhcnRpc3RpY3xlbnwxfHx8fDE3Njc4NDQ3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1719938073286-437141b562e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njc4MzU5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    stats: [
      { label: 'Reconstruction Error', value: '21% ↓' },
      { label: 'Dataset Cost Savings', value: '78%' },
      { label: 'Classification Accuracy', value: '17% ↑' },
      { label: 'Flower Categories', value: '102' },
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
