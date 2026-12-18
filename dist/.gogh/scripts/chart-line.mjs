// Apply dataset settings per series and options at the chart root.
export function chartLine({discrete=false, linear=false, historical=false,
  multiple=false, needsMarkers=false, overlapping=false} = {}) {
  const straight = discrete || linear
  return {
    dataset: {
      cubicInterpolationMode: straight ? 'default' : 'monotone',
      tension: 0,
      spanGaps: false,
      borderWidth: 2,
      ...(historical ? {borderDash: [6, 4]} : {}),
      fill: false,
      pointRadius: multiple && needsMarkers && !overlapping ? 3 : 0,
      pointHoverRadius: 5
    },
    options: {animation: false}
  }
}
