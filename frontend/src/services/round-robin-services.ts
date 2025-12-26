import api from "@/configs/axios-config";
import { API_ENDPOINTS } from "@/lib/api-endpoints";
import {
	RoundRobinRequest,
	RoundRobinResponse,
	ValidationRequest,
	ValidationResponse,
} from "@/types/services/round-robin";

export const roundRobinServices = {
	calculate: async <T = RoundRobinResponse>(data: RoundRobinRequest) => {
		return api.post<T>(API_ENDPOINTS.ROUND_ROBIN, data, {
			headers: {
				"Content-Type": "application/json",
			},
		});
	},

	validateWithAI: async <T = ValidationResponse>(data: ValidationRequest) => {
		return api.post<T>(API_ENDPOINTS.ROUND_ROBIN_VALIDATE, data, {
			headers: {
				"Content-Type": "application/json",
			},
		});
	},
};
