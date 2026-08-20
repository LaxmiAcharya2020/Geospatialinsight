export type Lake = { id: string; name: string; gl: boolean; elev: number; a92: number; a15: number; a22: number };

export const lakes: Lake[] = [
	{ id: "Lake_91", name: "Lumding Tsho", gl: true, elev: 4829, a92: 55.5, a15: 90.8, a22: 108 },
	{ id: "Lake_92", name: "Imja Tsho", gl: true, elev: 5002, a92: 70, a15: 140, a22: 176.8 },
	{ id: "Lake_249", name: "Unnamed", gl: false, elev: 4502, a92: 42.6, a15: 43.3, a22: 43.9 },
	{ id: "Lake_270", name: "Unnamed", gl: false, elev: 4688, a92: 31.8, a15: 32.3, a22: 32.7 },
	{ id: "Lake_274", name: "Unnamed", gl: false, elev: 5344, a92: 18.4, a15: 18.8, a22: 19.1 },
	{ id: "Lake_276", name: "Unnamed", gl: false, elev: 4915, a92: 22.9, a15: 23.3, a22: 23.6 },
	{ id: "Lake_285", name: "Unnamed", gl: false, elev: 5107, a92: 27.3, a15: 27.7, a22: 28 },
	{ id: "Lake_529", name: "Unnamed", gl: false, elev: 4756, a92: 25.1, a15: 25.5, a22: 25.9 },
	{ id: "Lake_919", name: "Unnamed", gl: false, elev: 5210, a92: 19.6, a15: 19.9, a22: 20.2 },
	{ id: "Lake_921", name: "Unnamed", gl: false, elev: 4890, a92: 17.2, a15: 17.7, a22: 18.1 },
];

export const lakeChange = (lake: Lake) => ((lake.a22 - lake.a92) / lake.a92) * 100;
