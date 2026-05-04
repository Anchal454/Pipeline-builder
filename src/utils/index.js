export const getNodeColorClass = (color) => {
  return color == "gray"
    ? `border-slate-600 bg-slate-800 text-white`
    : `border-${color}-500 bg-${color}-500/10 text-${color}-300`;
};

export const getGragNodeColorClass = (color) => {
  return color == "gray"
    ? `border-slate-600 bg-slate-800 text-white hover:bg-slate-700`
    : `border-${color}-500 bg-${color}-500/10 text-${color}-300 hover:bg-${color}-500/20`;
};
