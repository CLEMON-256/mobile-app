export * from '../services/api.service';

// Navigation Types
export type RootStackParamList = {
    Main: undefined;
    ServiceDetail: { categoryId: number; name: string };
    ProjectDetail: { projectId: number };
};

export type MainTabParamList = {
    Home: undefined;
    Services: undefined;
    Portfolio: undefined;
    Contact: undefined;
    About: undefined;
};
