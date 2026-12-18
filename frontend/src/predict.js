
export async function predictWater(ph, turbidity, oxygen) {
  const response = await fetch("/model.json");

  if (!response.ok) {
    throw new Error("Unable to load ANN model");
  }

  const model = await response.json();

  let values = [Number(ph), Number(turbidity), Number(oxygen)];

  values = values.map(
    (value, i) => (value - model.mean[i]) / model.scale[i]
  );

  for (const layer of model.layers) {
    values = layer.bias.map((bias, j) =>
      values.reduce(
        (sum, value, i) => sum + value * layer.weights[i][j],
        bias
      )
    );

    if (layer.activation === "relu") {
      values = values.map(v => Math.max(0, v));
    }

    if (layer.activation === "softmax") {
      const max = Math.max(...values);
      const exp = values.map(v => Math.exp(v - max));
      const total = exp.reduce((a, b) => a + b, 0);
      values = exp.map(v => v / total);
    }
  }

  const index = values.indexOf(Math.max(...values));

  return {
    prediction: model.classes[index],
    confidence: Number((values[index] * 100).toFixed(2)),
    probabilities: Object.fromEntries(
      model.classes.map((label, i) => [
        label,
        Number((values[i] * 100).toFixed(2))
      ])
    )
  };
}
