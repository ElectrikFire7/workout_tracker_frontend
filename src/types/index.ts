export interface User {
	id?: string;
	username: string;
	email: string;
}

export interface WorkoutSet {
	id?: string;
	reps: number;
	weight: number;
}

export interface Exercise {
	id?: string;
	exerciseName: string;
	targetGroup: string;
	workoutSets: WorkoutSet[];
}

export interface Session {
	id?: string;
	date: string;
	duration: number;
	exercises: Exercise[];
}

export interface LoginRequest {
	username: string;
	password: string;
}

export interface RegisterRequest {
	username: string;
	email: string;
	password: string;
}

export interface AuthResponse {
	token: string;
	user: User;
}

export interface ApiError {
	message: string;
	status?: number;
}
