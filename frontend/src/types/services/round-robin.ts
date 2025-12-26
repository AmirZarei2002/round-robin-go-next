export interface Process {
	name: string;
	arrival: number;
	burst: number;
	remaining?: number;
	finish?: number;
}

export interface RoundRobinRequest {
	quantum: number;
	processes: Process[];
}

export interface RoundRobinResponse {
	gantt: string[];
	finishTimes: Record<string, number>;
	waitingTimes: Record<string, number>;
	turnaroundTimes: Record<string, number>;
	avgWaitingTime: number;
	avgTurnaround: number;
}

export interface ValidationRequest {
	quantum: number;
	processes: Process[];
	result: RoundRobinResponse;
}

export interface ValidationResponse {
	status: "correct" | "incorrect";
	explanation: string;
	suggestions?: string[];
}
