
import pandas as pd
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report, confusion_matrix

from keras.models import Sequential
from keras.layers import Dense, Dropout, Input
from keras.utils import to_categorical

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "dataset" / "fishpond_dataset_multiclass_2153.csv"
FEATURE_COLUMNS = ["pH", "turbidity_NTU", "do_mgL"]

df = pd.read_csv(DATA_PATH)

missing_columns = set(FEATURE_COLUMNS + ["class"]) - set(df.columns)
if missing_columns:
    raise ValueError(
        "Dataset is missing required columns: "
        + ", ".join(sorted(missing_columns))
    )

if df[FEATURE_COLUMNS + ["class"]].isna().any().any():
    raise ValueError("Dataset contains missing values in required columns")

X = df[FEATURE_COLUMNS]
y_labels = df["class"]

scaler = StandardScaler()
X = scaler.fit_transform(X)

encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y_labels)
number_of_classes = len(encoder.classes_)
y = to_categorical(y_encoded, num_classes=number_of_classes)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y_encoded,
)

model = Sequential([
    Input(shape=(len(FEATURE_COLUMNS),)),
    Dense(32, activation="relu"),
    Dropout(0.2),
    Dense(16, activation="relu"),
    Dense(number_of_classes, activation="softmax"),
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

history = model.fit(
    X_train, y_train,
    epochs=50,
    batch_size=16,
    validation_split=0.2,
    verbose=1
)

loss, accuracy = model.evaluate(X_test, y_test, verbose=0)

print("\nTest Accuracy:", round(accuracy * 100, 2), "%")

y_pred = np.argmax(model.predict(X_test), axis=1)
y_true = np.argmax(y_test, axis=1)

print("\nClassification Report:")
print(classification_report(y_true, y_pred, target_names=encoder.classes_))

print("\nConfusion Matrix:")
print(confusion_matrix(y_true, y_pred))

model.save(BASE_DIR / "water_quality_model.keras")
joblib.dump(scaler, BASE_DIR / "scaler.pkl")
joblib.dump(encoder, BASE_DIR / "label_encoder.pkl")

plt.figure(figsize=(8, 5))
plt.plot(history.history['accuracy'], label='Training Accuracy')
plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
plt.title('ANN Model Accuracy')
plt.xlabel('Epochs')
plt.ylabel('Accuracy')
plt.legend()
plt.savefig(BASE_DIR / "accuracy_graph.png")

plt.figure(figsize=(8, 5))
sns.heatmap(
    confusion_matrix(y_true, y_pred),
    annot=True,
    fmt='d',
    xticklabels=encoder.classes_,
    yticklabels=encoder.classes_,
    cmap='Blues'
)
plt.title('Confusion Matrix')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.savefig(BASE_DIR / "confusion_matrix.png")

print("\nANN MODEL TRAINING COMPLETED!")