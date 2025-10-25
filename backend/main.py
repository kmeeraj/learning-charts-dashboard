from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import plotly.graph_objects as go
import plotly.express as px
from typing import List, Dict, Any
import json
import io
import base64

app = FastAPI(title="Learning Charts API", version="1.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChartData(BaseModel):
    labels: List[str]
    values: List[float]
    chart_type: str

@app.get("/")
async def root():
    return {"message": "Learning Charts API is running!"}

@app.get("/api/charts/sample-data")
async def get_sample_data():
    """Generate sample data for various chart types"""
    
    # Sample line chart data
    x = np.linspace(0, 10, 50)
    y1 = np.sin(x) + np.random.normal(0, 0.1, 50)
    y2 = np.cos(x) + np.random.normal(0, 0.1, 50)
    
    line_data = {
        "x": x.tolist(),
        "y1": y1.tolist(),
        "y2": y2.tolist(),
        "labels": ["Sine Wave", "Cosine Wave"]
    }
    
    # Sample bar chart data
    categories = ["Math", "Science", "English", "History", "Art"]
    scores = np.random.randint(60, 100, len(categories))
    
    bar_data = {
        "categories": categories,
        "values": scores.tolist()
    }
    
    # Sample pie chart data
    subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science"]
    hours = np.random.randint(10, 50, len(subjects))
    
    pie_data = {
        "labels": subjects,
        "values": hours.tolist()
    }
    
    # Sample scatter plot data
    n_points = 100
    x_scatter = np.random.normal(0, 1, n_points)
    y_scatter = 2 * x_scatter + np.random.normal(0, 0.5, n_points)
    
    scatter_data = {
        "x": x_scatter.tolist(),
        "y": y_scatter.tolist()
    }
    
    return {
        "line_chart": line_data,
        "bar_chart": bar_data,
        "pie_chart": pie_data,
        "scatter_plot": scatter_data
    }

@app.get("/api/charts/math-functions")
async def get_math_functions():
    """Generate data for mathematical functions"""
    x = np.linspace(-10, 10, 100)
    
    functions = {
        "quadratic": (x**2).tolist(),
        "cubic": (x**3).tolist(),
        "exponential": np.exp(x/3).tolist(),
        "logarithmic": np.log(np.abs(x) + 1).tolist(),
        "sine": np.sin(x).tolist(),
        "cosine": np.cos(x).tolist(),
        "x_values": x.tolist()
    }
    
    return functions

@app.get("/api/charts/statistics")
async def get_statistics_data():
    """Generate statistical data for analysis"""
    np.random.seed(42)  # For reproducible results
    
    # Normal distribution
    normal_data = np.random.normal(100, 15, 1000)
    
    # Exponential distribution
    exp_data = np.random.exponential(2, 1000)
    
    # Uniform distribution
    uniform_data = np.random.uniform(0, 100, 1000)
    
    # Create histogram data
    hist_normal, bins_normal = np.histogram(normal_data, bins=30)
    hist_exp, bins_exp = np.histogram(exp_data, bins=30)
    hist_uniform, bins_uniform = np.histogram(uniform_data, bins=30)
    
    return {
        "normal_distribution": {
            "data": normal_data.tolist(),
            "histogram": {
                "counts": hist_normal.tolist(),
                "bins": bins_normal.tolist()
            }
        },
        "exponential_distribution": {
            "data": exp_data.tolist(),
            "histogram": {
                "counts": hist_exp.tolist(),
                "bins": bins_exp.tolist()
            }
        },
        "uniform_distribution": {
            "data": uniform_data.tolist(),
            "histogram": {
                "counts": hist_uniform.tolist(),
                "bins": bins_uniform.tolist()
            }
        }
    }

@app.get("/api/charts/time-series")
async def get_time_series_data():
    """Generate time series data"""
    dates = pd.date_range(start='2023-01-01', end='2023-12-31', freq='D')
    
    # Generate time series with trend and seasonality
    trend = np.linspace(100, 150, len(dates))
    seasonal = 10 * np.sin(2 * np.pi * np.arange(len(dates)) / 365.25)
    noise = np.random.normal(0, 5, len(dates))
    
    values = trend + seasonal + noise
    
    time_series_data = {
        "dates": [d.strftime('%Y-%m-%d') for d in dates],
        "values": values.tolist(),
        "trend": trend.tolist(),
        "seasonal": seasonal.tolist()
    }
    
    return time_series_data

@app.post("/api/charts/custom")
async def create_custom_chart(chart_data: ChartData):
    """Create custom chart data"""
    try:
        if len(chart_data.labels) != len(chart_data.values):
            raise HTTPException(status_code=400, detail="Labels and values must have the same length")
        
        return {
            "labels": chart_data.labels,
            "values": chart_data.values,
            "chart_type": chart_data.chart_type,
            "summary": {
                "count": len(chart_data.values),
                "mean": np.mean(chart_data.values),
                "std": np.std(chart_data.values),
                "min": np.min(chart_data.values),
                "max": np.max(chart_data.values)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
