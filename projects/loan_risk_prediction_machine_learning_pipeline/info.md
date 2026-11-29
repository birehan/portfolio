---
title: "Loan Risk Prediction ML Pipeline (LightGBM + FLAML + MLflow)"
slug: loan-risk-prediction-pipeline
role: ML Engineer (personal project)
summary: "Loan risk pipeline: data ingestion, preprocessing, LightGBM training, FLAML tuning, MLflow tracking, Docker, and retraining in GitHub Actions."
outcome: "83.78% accuracy. The model retrains when the data drifts and is served as a REST API with MLflow and Docker."
stack:
  - Python
  - LightGBM
  - FLAML AutoML
  - MLflow
  - Docker
  - GitHub Actions
  - Streamlit
links:
  github: https://github.com/birehan/Loan-Risk-Prediction-Pipeline
order: 3
date: "Sep 2024"
---

# Loan Risk Prediction ML Pipeline

83.78% accuracy on loan default risk, with retraining when the data drifts. The pipeline runs from ingestion to a versioned model behind an API.

## The problem

Default risk depends on signals spread across loan details, payment history, and underwriting variables. A notebook model goes stale as the data drifts, and it is hard to serve or reproduce.

## What I built

- Data pipeline: ingestion from several CSVs, schema checks, missing-value handling, correlation pruning, and an 80/20 split.
- Modeling: LightGBM, with hyperparameters tuned by FLAML. I tracked accuracy, precision, recall, and feature importance.
- Experiment tracking: MLflow logs model versions, hyperparameters, and metrics.
- Serving: Docker image, REST API, model pulled from the MLflow registry.
- Retraining: GitHub Actions retrains on fresh data each month, runs FLAML again, and rebuilds the container.
- A Streamlit app for predictions and the main metrics.

## Stack

Python, LightGBM, FLAML AutoML, MLflow, Docker, GitHub Actions, Streamlit. The same image can deploy to AWS SageMaker, Databricks, Google Cloud, or Render.

[GitHub repo](https://github.com/birehan/Loan-Risk-Prediction-Pipeline)
