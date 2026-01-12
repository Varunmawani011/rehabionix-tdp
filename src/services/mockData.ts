import { useState, useEffect } from 'react';

export interface HandData {
    fingers: {
        thumb: number;
        index: number;
        middle: number;
        ring: number;
        little: number;
    };
    gripStrength: number;
    batteryLevel: number;
    isConnected: boolean;
}

// Singleton state simulation
class MockHardware {
    private static instance: MockHardware;
    private listeners: Set<(data: HandData) => void> = new Set();
    private interval: any = null;

    private state: HandData = {
        fingers: { thumb: 0, index: 0, middle: 0, ring: 0, little: 0 },
        gripStrength: 0,
        batteryLevel: 85,
        isConnected: true,
    };

    private constructor() {
        this.startSimulation();
    }

    public static getInstance(): MockHardware {
        if (!MockHardware.instance) {
            MockHardware.instance = new MockHardware();
        }
        return MockHardware.instance;
    }

    private startSimulation() {
        if (this.interval) clearInterval(this.interval);
        this.interval = setInterval(() => {
            if (!this.state.isConnected) {
                // Return zero data if disconnected
                this.updateState({
                    fingers: { thumb: 0, index: 0, middle: 0, ring: 0, little: 0 },
                    gripStrength: 0
                });
                return;
            }

            // Simulate random movements
            this.updateState({
                fingers: {
                    thumb: Math.max(0, Math.min(100, this.state.fingers.thumb + (Math.random() - 0.5) * 20)),
                    index: Math.max(0, Math.min(100, this.state.fingers.index + (Math.random() - 0.5) * 20)),
                    middle: Math.max(0, Math.min(100, this.state.fingers.middle + (Math.random() - 0.5) * 20)),
                    ring: Math.max(0, Math.min(100, this.state.fingers.ring + (Math.random() - 0.5) * 20)),
                    little: Math.max(0, Math.min(100, this.state.fingers.little + (Math.random() - 0.5) * 20)),
                },
                gripStrength: Math.max(0, Math.min(100, this.state.gripStrength + (Math.random() - 0.5) * 10)),
                batteryLevel: Math.max(0, this.state.batteryLevel - 0.001) // Slowly drain
            });
        }, 100);
    }

    private updateState(updates: Partial<HandData>) {
        this.state = { ...this.state, ...updates };
        this.notify();
    }

    public subscribe(callback: (data: HandData) => void) {
        this.listeners.add(callback);
        callback(this.state); // Immediate update
        return () => this.listeners.delete(callback);
    }

    private notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    public toggleConnection() {
        this.updateState({ isConnected: !this.state.isConnected });
    }

    public setConnection(status: boolean) {
        this.updateState({ isConnected: status });
    }
}

const hardware = MockHardware.getInstance();

export function useHandData() {
    const [data, setData] = useState<HandData>(hardware['state']); // Init with current state

    useEffect(() => {
        const unsubscribe = hardware.subscribe(setData);
        return () => {
            unsubscribe();
        };
    }, []);

    return {
        ...data,
        toggleConnection: () => hardware.toggleConnection()
    };
}
