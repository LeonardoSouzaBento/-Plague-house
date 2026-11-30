import { Component, type ErrorInfo, type ReactNode } from 'react';

interface GameErrorBoundaryProps {
  children: ReactNode;
}

interface GameErrorBoundaryState {
  hasError: boolean;
}

export class GameErrorBoundary extends Component<
  GameErrorBoundaryProps,
  GameErrorBoundaryState
> {
  state: GameErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): GameErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro na inicialização da cena 3D:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100vw',
            height: '100vh',
            padding: '24px',
            background: '#0f172a',
            color: '#f8fafc',
            textAlign: 'center',
            fontSize: '14px',
          }}
        >
          Não foi possível inicializar a renderização 3D. Verifique se o WebGL
          está habilitado no navegador e recarregue a página.
        </div>
      );
    }

    return this.props.children;
  }
}
