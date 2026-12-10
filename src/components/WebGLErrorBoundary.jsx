import React from "react";

const isWebGLAvailable = () => {
  try {
    if (typeof window === "undefined" || !window.WebGLRenderingContext) {
      return false;
    }
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
};

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: !isWebGLAvailable() };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn("WebGL scene failed to initialize:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="w-full h-full flex items-center justify-center p-6 text-center text-slate-600">
            <p className="max-w-md text-sm">
              3D view is unavailable because WebGL is disabled in your browser.
              Enable hardware acceleration to view the interactive scene.
            </p>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default WebGLErrorBoundary;
