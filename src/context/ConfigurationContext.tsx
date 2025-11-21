"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { InitialConfigurationType } from "../schemas/initialConfigurationSchema";
import { dailyConfigurationSchema } from "../schemas/dailyConfigurationSchema";
import { z } from "zod";

export type DailyConfigurationType = z.infer<typeof dailyConfigurationSchema>;

interface ConfigurationContextType {
	initialConfig: InitialConfigurationType | null;
	dailyConfig: DailyConfigurationType | null;
	setInitialConfig: (config: InitialConfigurationType) => void;
	setDailyConfig: (config: DailyConfigurationType) => void;
	resetConfiguration: () => void;
}

const ConfigurationContext = createContext<ConfigurationContextType | undefined>(undefined);

export const ConfigurationProvider = ({ children }: { children: ReactNode }) => {
	const [initialConfig, setInitialConfig] = useState<InitialConfigurationType | null>(null);
	const [dailyConfig, setDailyConfig] = useState<DailyConfigurationType | null>(null);

	const resetConfiguration = () => {
		setInitialConfig(null);
		setDailyConfig(null);
	};

	const value: ConfigurationContextType = {
		initialConfig,
		dailyConfig,
		setInitialConfig,
		setDailyConfig,
		resetConfiguration,
	};

	return (
		<ConfigurationContext.Provider value={value}>
			{children}
		</ConfigurationContext.Provider>
	);
};

export const useConfiguration = () => {
	const context = useContext(ConfigurationContext);
	if (context === undefined) {
		throw new Error("useConfiguration must be used within ConfigurationProvider");
	}
	return context;
};
