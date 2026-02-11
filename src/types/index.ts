export interface User {
	id?: string;
	username: string;
	email: string;
}

export interface WorkoutSet {
	id?: string;
	reps: number;
	weight: number;
	exerciseId?: number;
}

export interface Exercise {
	id?: number;
	exerciseName: string;
	targetGroup: string;
	sessionId?: number;
	workoutSets: WorkoutSet[];
}

export interface Session {
	id?: number;
	date: string;
	duration: number;
	exercises: Exercise[];
}

export interface CreateSession{
	day: string;
	duration: number;
}

export interface LoginRequest {
	username: string;
	password: string;
}

export interface RegisterRequest {
	username: string;
	emailId: string;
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
