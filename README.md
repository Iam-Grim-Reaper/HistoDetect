# 🧠 HistoDetect — AI-Powered Histopathological Cancer Detection

## 🚀 Overview

**HistoDetect** is an end-to-end deep learning system for automated detection of lung and colon cancer from histopathological images.

It combines:

* **ConvNeXt-Small** for high-performance classification
* **Grad-CAM** for explainable AI
* A **FastAPI + Next.js** full-stack deployment

This project demonstrates a complete pipeline from **data preprocessing → model inference → explainable visualization → user interaction**.

---

## 🎯 Why This Project Matters

Early cancer detection is critical for improving survival rates. Manual histopathological analysis is:

* time-consuming
* prone to inter-observer variability

HistoDetect provides:

* ⚡ Faster analysis
* 🧠 AI-assisted decision support
* 🔍 Transparent predictions via explainability

---

## 🧩 Key Features

### 🔬 Multi-Class Classification

* Lung Benign
* Lung Adenocarcinoma
* Lung Squamous Cell Carcinoma
* Colon Adenocarcinoma
* Colon Benign

### 🧠 Deep Learning Model

* ConvNeXt-Small (transfer learning)
* Fine-tuned on histopathology dataset
* Optimized using augmentation + normalization

### 🔥 Explainable AI (XAI)

* Grad-CAM heatmaps
* Highlights tumor-relevant regions
* Improves interpretability

### 🌐 Full-Stack Application

* **Backend**: FastAPI (REST APIs)
* **Frontend**: Next.js + Tailwind CSS

### ⚡ Real-Time Inference

Upload image → get prediction + heatmap instantly

---

## 🏗️ System Architecture

```
User Image Upload
        ↓
Frontend (Next.js UI)
        ↓
FastAPI Backend (REST API)
        ↓
Image Preprocessing
        ↓
ConvNeXt Model
        ↓
Grad-CAM Generation
        ↓
Prediction + Heatmap
        ↓
Frontend Display
```

---

## ⚙️ How It Works (Technical Flow)

1. Image is uploaded via frontend
2. Backend validates and preprocesses:

   * resizing
   * normalization
3. Image passed to ConvNeXt model
4. Model outputs class probabilities
5. Grad-CAM:

   * extracts feature maps
   * computes gradients
   * generates heatmap
6. Response sent back to frontend

---

## 🛠️ Tech Stack

### Machine Learning

* PyTorch
* ConvNeXt-Small
* Grad-CAM

### Backend

* FastAPI
* Uvicorn

### Frontend

* Next.js
* React
* Tailwind CSS

### Utilities

* NumPy
* OpenCV
* Matplotlib

---

## 📂 Project Structure

```
histodetect/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   ├── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
│
└── README.md
```

---

## ⚙️ Setup Instructions

### Clone

```bash
git clone https://github.com/Iam-Grim-Reaper/HistoDetect.git
cd HistoDetect
```

---

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔌 API Endpoints

### Health Check

```
GET /health
```

### Prediction

```
POST /predict
```

**Input:**

* Image file (jpg/png)

**Output:**

* Predicted class
* Confidence score
* Grad-CAM heatmap

---

## 📊 Model Performance

| Metric    | Value |
| --------- | ----- |
| Accuracy  | ~99%  |
| Precision | High  |
| Recall    | High  |
| F1 Score  | High  |

---

## 🧪 Dataset

* Lung & Colon Histopathology Dataset
* ~25,000 images
* 5 classes
* Augmented dataset for training robustness

---

## 🔍 Explainability

Grad-CAM highlights critical regions influencing predictions, making the model:

* interpretable
* clinically useful
* less of a “black box”

---

## 📸 Screenshots

> Add:

* Upload UI
* Prediction result
* Grad-CAM output

---

## 🚧 Future Work

* Whole-slide image support (WSI)
* Model ensemble
* Cloud deployment (Azure / AWS)
* Clinical validation datasets
* Performance optimization for edge devices

---

## 📌 Conclusion

HistoDetect bridges deep learning and medical diagnostics by combining **accuracy with interpretability**, making it suitable for real-world healthcare assistance systems.

---

## 👤 Author

**Shriyans (Iam-Grim-Reaper)**

---

## ⭐ Support

If you found this useful, consider giving the repo a star!
