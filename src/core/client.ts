import { createAxios } from "./http";

/**
 * Tipo derivado da instância do Axios
 * (evita problemas no build de types)
 */
type AxiosInstance = ReturnType<typeof createAxios>;

/**
 * Builder de opções (estilo fluente):
 *
 * ```ts
 * new CoreClient.Options()
 *   .apiKey("SUA_API_KEY");
 * ```
 */
export class CoreClientOptions {
  private _config?: { key?: string; baseURL?: string };

  constructor(apiKey?: string) {
    if (apiKey) {
      this._config = { key: apiKey };
    }
  }

  public apiKey(key: string): this {
    this._config = { ...(this._config ?? {}), key };
    return this;
  }

  public baseURL(url: string): this {
    this._config = { ...(this._config ?? {}), baseURL: url };
    return this;
  }

  public get config(): { key?: string; baseURL?: string } {
    return this._config ?? {};
  }
}

/**
 * Cliente base da caBRAPI
 */
export class CoreClient {
  /**
   * Builder de opções: `new CoreClient.Options().apiKey("...")`
   */
  public static readonly Options = CoreClientOptions;

  public http: AxiosInstance;

  constructor(options: CoreClientOptions = new CoreClientOptions()) {
    if (!(options instanceof CoreClientOptions)) {
      throw new Error(
        "Formato inválido. Use: new CoreClient.Options().apiKey('...').",
      );
    }

    this.http = createAxios({
      baseURL: options.config.baseURL,
      apiKey: options.config.key,
    });
  }
}
