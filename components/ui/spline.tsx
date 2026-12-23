'use client'

import { Component, Suspense, lazy } from 'react'
import type { Application } from '@splinetool/runtime'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
    scene: string
    className?: string
    onLoad?: (app: Application) => void
    onError?: () => void
}

// a scene that fails to load throws during render; without this the whole page goes down with it
class SceneBoundary extends Component<{ children: React.ReactNode; onError?: () => void }> {
    state = { failed: false }
    static getDerivedStateFromError() { return { failed: true } }
    componentDidCatch() { this.props.onError?.() }
    render() { return this.state.failed ? null : this.props.children }
}

export function SplineScene({ scene, className, onLoad, onError }: SplineSceneProps) {
    return (
        <SceneBoundary onError={onError}>
        <Suspense
            fallback={
                <div className="w-full h-full flex items-center justify-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500 animate-pulse">Booting robot…</span>
                </div>
            }
        >
            <Spline
                scene={scene}
                className={className}
                onLoad={onLoad}
            />
        </Suspense>
        </SceneBoundary>
    )
}
