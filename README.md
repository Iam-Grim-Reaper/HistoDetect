\# 🧠 HistoDetect — AI-Powered Histopathological Cancer Detection



\## 🚀 Overview



\*\*HistoDetect\*\* is an end-to-end deep learning system designed to assist in the automated detection of lung and colon cancer from histopathological images.



The system leverages a fine-tuned \*\*ConvNeXt-Small\*\* model for high-accuracy classification and integrates \*\*Grad-CAM (Gradient-weighted Class Activation Mapping)\*\* to provide visual explanations, enhancing interpretability and trust in AI-driven diagnosis.



This project demonstrates a complete AI pipeline—from model training to deployment—integrated into an interactive web application.



\---



\## 🧩 Key Features



\* 🔬 \*\*Multi-class Cancer Detection\*\*



&#x20; \* Lung Benign

&#x20; \* Lung Adenocarcinoma

&#x20; \* Lung Squamous Cell Carcinoma

&#x20; \* Colon Adenocarcinoma

&#x20; \* Colon Benign



\* 🧠 \*\*Deep Learning Model\*\*



&#x20; \* Fine-tuned ConvNeXt-Small architecture

&#x20; \* Transfer learning with optimized hyperparameters



\* 🔥 \*\*Explainable AI (XAI)\*\*



&#x20; \* Grad-CAM heatmaps to highlight regions influencing predictions



\* 🌐 \*\*Full-Stack Web Application\*\*



&#x20; \* Backend: FastAPI

&#x20; \* Frontend: React (Next.js)



\* ⚡ \*\*Real-time Inference\*\*



&#x20; \* Upload image → Get prediction + visualization instantly



\* 📊 \*\*Robust Preprocessing Pipeline\*\*



&#x20; \* Image normalization, resizing, augmentation



\---



\## 🏗️ System Architecture



```

User Upload Image

&#x20;       ↓

Frontend (React / Next.js)

&#x20;       ↓

FastAPI Backend (REST API)

&#x20;       ↓

Preprocessing Pipeline

&#x20;       ↓

ConvNeXt Model Inference

&#x20;       ↓

Grad-CAM Generation

&#x20;       ↓

Prediction + Heatmap Response

&#x20;       ↓

Frontend Visualization

```



\---



\## 🛠️ Tech Stack



\### 🔹 Machine Learning



\* Python

\* PyTorch

\* ConvNeXt-Small

\* Grad-CAM



\### 🔹 Backend



\* FastAPI

\* Uvicorn



\### 🔹 Frontend



\* React

\* Next.js

\* Tailwind CSS



\### 🔹 Tools



\* NumPy, OpenCV

\* Matplotlib

\* Google Colab (training)



\---



\## 📂 Project Structure



```

histodetect/

│

├── backend/

│   ├── app/

│   │   ├── api/           # API routes

│   │   ├── core/          # Configurations

│   │   ├── models/        # Model loading

│   │   ├── services/      # Inference + Grad-CAM

│   │   ├── utils/         # Preprocessing

│   │   └── main.py        # FastAPI entry point

│   ├── requirements.txt

│

├── frontend/

│   ├── app/               # Pages

│   ├── components/        # UI components

│   ├── lib/               # API utilities

│   └── public/            # Static assets

│

└── README.md

```



\---



\## ⚙️ Installation \& Setup



\### 1️⃣ Clone Repository



```bash

git clone https://github.com/Iam-Grim-Reaper/HistoDetect.git

cd HistoDetect

```



\---



\### 2️⃣ Backend Setup (FastAPI)



```bash

cd backend

python -m venv venv

venv\\Scripts\\activate   # Windows

pip install -r requirements.txt

```



Run backend:



```bash

uvicorn app.main:app --reload

```



\---



\### 3️⃣ Frontend Setup (Next.js)



```bash

cd frontend

npm install

npm run dev

```



\---



\## ▶️ Usage



1\. Open the frontend in browser

2\. Upload a histopathology image

3\. View:



&#x20;  \* Predicted cancer class

&#x20;  \* Confidence score

&#x20;  \* Grad-CAM heatmap visualization



\---



\## 📊 Model Performance



| Metric    | Value |

| --------- | ----- |

| Accuracy  | \~99%  |

| Precision | High  |

| Recall    | High  |

| F1 Score  | High  |



> Note: High accuracy is achieved due to dataset quality and augmentation strategies.



\---



\## 🧪 Dataset



\* \*\*Lung and Colon Cancer Histopathological Images Dataset\*\*

\* \~25,000 images

\* 5 balanced classes

\* Derived via augmentation from original microscopy images



\---



\## 🔍 Explainability with Grad-CAM



Grad-CAM enables visual interpretation by highlighting the regions in the image that contributed most to the model's decision.



This is critical in medical AI systems to:



\* Improve trust

\* Assist clinical validation

\* Reduce black-box concerns



\---



\## 📸 Screenshots (Add these)



\* UI Upload Page

\* Prediction Output

\* Grad-CAM Heatmap Example



\---



\## 🚧 Future Enhancements



\* 🧬 Multi-instance learning (whole-slide images)

\* ☁️ Cloud deployment (Azure / AWS)

\* 📱 Mobile compatibility

\* 🧠 Model ensemble for improved robustness

\* 📊 Clinical dataset validation



\---



\## 📌 Conclusion



HistoDetect demonstrates the practical integration of deep learning and explainable AI in medical imaging. By combining high-performance models with interpretability techniques, the system provides both accuracy and transparency—two critical factors in real-world healthcare applications.



\---



\## 👤 Author



\*\*Shriyans (Iam-Grim-Reaper)\*\*

AI / Data Engineering Enthusiast



\---



\## ⭐ If you like this project



Give it a star on GitHub!



