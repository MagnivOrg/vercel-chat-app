export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { NodeSDK } = await import("@opentelemetry/sdk-node");
    const { OTLPTraceExporter } = await import(
      "@opentelemetry/exporter-trace-otlp-http"
    );
    const { resourceFromAttributes } = await import("@opentelemetry/resources");

    const defaultPromptLayerTraceUrl = "https://api.promptlayer.com/v1/traces";
    const promptLayerTraceUrl =
      process.env.PROMPTLAYER_TRACE_URL?.trim() || defaultPromptLayerTraceUrl;
    const serviceName = process.env.OTEL_SERVICE_NAME ?? "vercel-chat-app";

    const globalForTelemetry = globalThis as typeof globalThis & {
      __promptLayerOtelSdk?: InstanceType<typeof NodeSDK>;
      __promptLayerOtelStarted?: boolean;
    };

    if (globalForTelemetry.__promptLayerOtelStarted) {
      return;
    }

    globalForTelemetry.__promptLayerOtelStarted = true;

    const apiKey = process.env.PROMPTLAYER_API_KEY;

    if (!apiKey) {
      console.warn(
        "PROMPTLAYER_API_KEY is not set; skipping PromptLayer OpenTelemetry export.",
      );
      return;
    }

    const sdk =
      globalForTelemetry.__promptLayerOtelSdk ??
      new NodeSDK({
        resource: resourceFromAttributes({
          "service.name": serviceName,
          "promptlayer.telemetry.source": "vercel-ai-sdk",
        }),
        traceExporter: new OTLPTraceExporter({
          url: promptLayerTraceUrl,
          headers: {
            "X-API-Key": apiKey,
          },
        }),
      });

    globalForTelemetry.__promptLayerOtelSdk = sdk;

    await sdk.start();

    process.on("SIGTERM", () => {
      void sdk.shutdown();
    });

    process.on("SIGINT", () => {
      void sdk.shutdown();
    });
  }
}
