
import streamlit as st
import pandas as pd
import numpy as np
import joblib
from pathlib import Path
from tensorflow.keras.models import load_model

BASE_DIR = Path(__file__).resolve().parent

st.set_page_config(
    page_title="AquaSense | Water Intelligence",
    page_icon="💧",
    layout="wide"
)


@st.cache_resource
def load_resources():
    model = load_model(BASE_DIR / "water_quality_model.keras")
    scaler = joblib.load(BASE_DIR / "scaler.pkl")
    encoder = joblib.load(BASE_DIR / "label_encoder.pkl")
    return model, scaler, encoder


model, scaler, encoder = load_resources()

if "history" not in st.session_state:
    st.session_state.history = []


def predict_water(ph, turbidity, oxygen):
    values = pd.DataFrame(
        [[ph, turbidity, oxygen]],
        columns=["pH", "turbidity_NTU", "do_mgL"]
    )

    scaled = scaler.transform(values)
    probabilities = model.predict(scaled, verbose=0)[0]

    index = int(np.argmax(probabilities))
    result = encoder.inverse_transform([index])[0]
    confidence = float(probabilities[index]) * 100

    return result, confidence, probabilities


def save_history(ph, turbidity, oxygen, result, confidence):
    st.session_state.history.insert(0, {
        "pH": ph,
        "Turbidity (NTU)": turbidity,
        "Dissolved Oxygen (mg/L)": oxygen,
        "Predicted Class": result,
        "Confidence (%)": round(confidence, 2)
    })


st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

html, body, [class*="css"] {
    font-family: 'DM Sans', sans-serif;
}

.stApp {
    background:
        radial-gradient(ellipse at 12% 8%, rgba(0,220,200,0.17), transparent 32%),
        radial-gradient(ellipse at 88% 20%, rgba(20,120,220,0.18), transparent 35%),
        linear-gradient(135deg, #061522, #092b3c 52%, #061a2b);
    color: #effcff;
}

[data-testid="stHeader"] {
    background: transparent;
}

.block-container {
    max-width: 1450px;
    padding: 2rem 3rem;
}

h1, h2, h3, p, label {
    color: #effcff !important;
}

.hero {
    background: linear-gradient(115deg,
        rgba(9,65,86,0.96),
        rgba(0,155,157,0.72));
    padding: 42px;
    border-radius: 25px;
    border: 1px solid rgba(120,240,230,0.28);
    box-shadow: 0 18px 50px rgba(0,0,0,0.22);
    margin-bottom: 28px;
}

.hero h1 {
    font-size: 48px;
    font-weight: 800;
    margin: 0;
    letter-spacing: -1.5px;
}

.hero p {
    color: #d2f8f5 !important;
}

.eyebrow {
    letter-spacing: 3px;
    font-size: 11px;
    font-weight: 700;
    color: #79f2df;
}

.metric-card {
    background: rgba(18,57,76,0.76);
    padding: 25px;
    border-radius: 20px;
    border: 1px solid rgba(110,220,220,0.2);
    text-align: center;
    min-height: 115px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

.metric-value {
    font-size: 32px;
    font-weight: 800;
    color: #5df3dc;
}

.metric-label {
    font-size: 11px;
    color: #c6e8ef;
    letter-spacing: 1.2px;
}

.panel {
    background: rgba(15,49,67,0.78);
    padding: 25px;
    border-radius: 20px;
    border: 1px solid rgba(110,220,220,0.18);
    margin: 12px 0;
}

.result-card {
    background: linear-gradient(120deg, #087e8b, #12a99d);
    padding: 30px;
    border-radius: 22px;
    text-align: center;
    box-shadow: 0 12px 35px rgba(0,180,170,0.2);
    margin: 20px 0;
}

.result-card h1 {
    font-size: 43px;
    margin: 5px;
}

div.stButton > button {
    background: linear-gradient(100deg, #20cdbb, #63e6d4);
    color: #062b37;
    border: none;
    border-radius: 12px;
    padding: 14px;
    font-weight: 800;
    transition: 0.25s;
}

div.stButton > button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(32,205,187,0.3);
    color: #062b37;
}

[data-testid="stSidebar"] {
    background: #071d2c;
}

[data-testid="stTabs"] button {
    font-weight: 700;
}

div[data-testid="stMetric"] {
    background: rgba(18,57,76,0.7);
    padding: 15px;
    border-radius: 14px;
    border: 1px solid rgba(110,220,220,0.15);
}

.stProgress > div > div > div {
    background-color: #36d9c5;
}

footer {
    visibility: hidden;
}
</style>
""", unsafe_allow_html=True)


st.markdown("""
<div class="hero">
    <div class="eyebrow">ENVIRONMENTAL INTELLIGENCE • AI POWERED</div>
    <h1>💧 AquaSense</h1>
    <p style="font-size:18px;">
        Understand water. Predict quality. Support smarter decisions.
    </p>
    <p>
        An Artificial Neural Network based water-quality classification platform.
    </p>
</div>
""", unsafe_allow_html=True)


st.markdown("### The Intelligence Dashboard")

a, b, c, d = st.columns(4)

for col, value, label in [
    (a, "2,153", "DATASET SAMPLES"),
    (b, "03", "INPUT PARAMETERS"),
    (c, "04", "QUALITY CLASSES"),
    (d, "ANN", "DEEP LEARNING MODEL")
]:
    with col:
        st.markdown(f"""
        <div class="metric-card">
            <div class="metric-value">{value}</div>
            <div class="metric-label">{label}</div>
        </div>
        """, unsafe_allow_html=True)


st.write("")

analysis_tab, compare_tab, history_tab, insights_tab = st.tabs([
    "💧 WATER ANALYSIS",
    "⚖️ SAMPLE COMPARISON",
    "📋 PREDICTION HISTORY",
    "🧠 MODEL LAB"
])


with analysis_tab:

    st.markdown("## Analyse a Water Sample")
    st.write("Enter the measured water parameters to generate an intelligent prediction.")

    left, right = st.columns([1.15, 0.85], gap="large")

    with left:
        st.markdown("### Sample Parameters")

        ph = st.number_input(
            "⚗️ pH Level",
            min_value=0.0,
            max_value=14.0,
            value=7.0,
            step=0.1,
            key="main_ph"
        )

        turbidity = st.number_input(
            "🌊 Turbidity (NTU)",
            min_value=0.0,
            max_value=1000.0,
            value=5.0,
            step=0.5,
            key="main_turbidity"
        )

        oxygen = st.number_input(
            "🫧 Dissolved Oxygen (mg/L)",
            min_value=0.0,
            max_value=30.0,
            value=6.0,
            step=0.1,
            key="main_oxygen"
        )

        st.caption("Enter values obtained from water-quality measurements.")

        analyse = st.button(
            "✨  ANALYSE WATER QUALITY",
            use_container_width=True,
            key="main_predict"
        )

    with right:
        st.markdown("### Inside the Neural Network")

        st.markdown("""
        <div class="panel">
            <div class="eyebrow">MODEL ARCHITECTURE</div>
            <h2 style="color:#5df3dc;">Artificial Neural Network</h2>
            <p>Three numerical input features</p>
            <p>↓</p>
            <p>32 neurons • ReLU</p>
            <p>↓</p>
            <p>Dropout • 20%</p>
            <p>↓</p>
            <p>16 neurons • ReLU</p>
            <p>↓</p>
            <p style="color:#5df3dc;">Four output classes • Softmax</p>
        </div>
        """, unsafe_allow_html=True)

    if analyse:
        result, confidence, probabilities = predict_water(
            ph, turbidity, oxygen
        )

        save_history(ph, turbidity, oxygen, result, confidence)

        st.markdown("---")
        st.markdown("## Your Analysis Result")

        st.markdown(f"""
        <div class="result-card">
            <div class="eyebrow">ANN PREDICTION</div>
            <h1>{result}</h1>
            <h3>{confidence:.2f}%</h3>
            <p>Model prediction confidence</p>
        </div>
        """, unsafe_allow_html=True)

        st.markdown("### Probability Distribution")

        for label, probability in zip(encoder.classes_, probabilities):
            st.write(f"**{label}** — {probability * 100:.2f}%")
            st.progress(float(probability))

        st.markdown("### Measurement Summary")

        x, y, z = st.columns(3)
        x.metric("pH", f"{ph:.2f}")
        y.metric("Turbidity", f"{turbidity:.2f} NTU")
        z.metric("Dissolved Oxygen", f"{oxygen:.2f} mg/L")

        st.info(
            "This is a model-based classification, not a laboratory "
            "water test or drinking-water safety certification."
        )


with compare_tab:

    st.markdown("## Compare Two Water Samples")
    st.write("Explore how different measurements influence the ANN predictions.")

    sample_a, sample_b = st.columns(2)

    with sample_a:
        st.markdown("### Sample A")

        ph_a = st.number_input("pH", 0.0, 14.0, 7.0, 0.1, key="ph_a")
        turb_a = st.number_input("Turbidity (NTU)", 0.0, 1000.0, 5.0, 0.5, key="turb_a")
        do_a = st.number_input("Dissolved Oxygen (mg/L)", 0.0, 30.0, 6.0, 0.1, key="do_a")

    with sample_b:
        st.markdown("### Sample B")

        ph_b = st.number_input("pH ", 0.0, 14.0, 8.0, 0.1, key="ph_b")
        turb_b = st.number_input("Turbidity (NTU) ", 0.0, 1000.0, 20.0, 0.5, key="turb_b")
        do_b = st.number_input("Dissolved Oxygen (mg/L) ", 0.0, 30.0, 4.0, 0.1, key="do_b")

    if st.button("⚖️ COMPARE SAMPLES", use_container_width=True):

        result_a, confidence_a, probabilities_a = predict_water(
            ph_a, turb_a, do_a
        )

        result_b, confidence_b, probabilities_b = predict_water(
            ph_b, turb_b, do_b
        )

        save_history(ph_a, turb_a, do_a, result_a, confidence_a)
        save_history(ph_b, turb_b, do_b, result_b, confidence_b)

        st.markdown("### Comparison Results")

        ca, cb = st.columns(2)

        with ca:
            st.markdown(f"""
            <div class="result-card">
                <h3>Sample A</h3>
                <h1>{result_a}</h1>
                <h3>{confidence_a:.2f}%</h3>
            </div>
            """, unsafe_allow_html=True)

        with cb:
            st.markdown(f"""
            <div class="result-card">
                <h3>Sample B</h3>
                <h1>{result_b}</h1>
                <h3>{confidence_b:.2f}%</h3>
            </div>
            """, unsafe_allow_html=True)

        comparison = pd.DataFrame({
            "Quality Class": encoder.classes_,
            "Sample A (%)": probabilities_a * 100,
            "Sample B (%)": probabilities_b * 100
        })

        st.markdown("### Class Probability Comparison")
        st.bar_chart(
            comparison.set_index("Quality Class")
        )

        st.caption(
            "The comparison reflects model outputs, not a direct "
            "measurement of overall water safety."
        )


with history_tab:

    st.markdown("## Prediction Records")
    st.write("Review the water samples analysed during this session.")

    if st.session_state.history:

        history_df = pd.DataFrame(st.session_state.history)

        st.dataframe(
            history_df,
            use_container_width=True,
            hide_index=True
        )

        csv = history_df.to_csv(index=False).encode("utf-8")

        st.download_button(
            "⬇️ DOWNLOAD PREDICTION REPORT",
            data=csv,
            file_name="AquaSense_Prediction_History.csv",
            mime="text/csv",
            use_container_width=True
        )

        if st.button("Clear Session History"):
            st.session_state.history = []
            st.rerun()

    else:
        st.info("No prediction records yet. Analyse a sample to create your first record.")


with insights_tab:

    st.markdown("## Neural Network Laboratory")
    st.write("Explore the architecture, training behaviour and evaluation visuals.")

    st.markdown("### ANN Model Configuration")

    config1, config2 = st.columns(2)

    with config1:
        st.markdown("""
        <div class="panel">
            <h3>Input & Hidden Layers</h3>
            <p>Input features: 3</p>
            <p>Hidden layer 1: 32 neurons</p>
            <p>Activation: ReLU</p>
            <p>Dropout: 20%</p>
            <p>Hidden layer 2: 16 neurons</p>
            <p>Activation: ReLU</p>
        </div>
        """, unsafe_allow_html=True)

    with config2:
        st.markdown("""
        <div class="panel">
            <h3>Training Configuration</h3>
            <p>Output classes: 4</p>
            <p>Output activation: Softmax</p>
            <p>Optimizer: Adam</p>
            <p>Loss: Categorical Crossentropy</p>
            <p>Epochs: 50</p>
            <p>Batch size: 16</p>
        </div>
        """, unsafe_allow_html=True)

    st.markdown("### Training Accuracy")

    accuracy_path = BASE_DIR / "accuracy_graph.png"

    if accuracy_path.exists():
        st.image(str(accuracy_path), use_container_width=True)
    else:
        st.warning("Accuracy graph not found.")

    st.markdown("### Confusion Matrix")

    matrix_path = BASE_DIR / "confusion_matrix.png"

    if matrix_path.exists():
        st.image(str(matrix_path), use_container_width=True)
    else:
        st.warning("Confusion matrix not found.")

    st.markdown("### Dataset Information")

    st.write("""
    - Dataset samples: 2,153
    - Total dataset columns: 10
    - Model input features: pH, turbidity and dissolved oxygen
    - Target variable: Water-quality class
    - Classification categories: Caution, Normal, Severe and Warning
    - Preprocessing: StandardScaler
    """)

    st.warning(
        "Dataset limitation: The original class labels were generated "
        "using seven water-quality parameters. This model uses three "
        "parameters to estimate those existing labels. It should not be "
        "interpreted as an independent drinking-water safety assessment."
    )


st.markdown("---")

st.markdown("""
<div style="text-align:center; padding:20px;">
    <div style="font-size:24px;">💧 <b>AquaSense</b></div>
    <p style="color:#8bbcc9 !important;">
        Intelligent Water Quality Analysis • Powered by Artificial Neural Networks
    </p>
    <p style="font-size:12px; color:#7399a6 !important;">
        Academic Deep Learning Mini Project
    </p>
</div>
""", unsafe_allow_html=True)
