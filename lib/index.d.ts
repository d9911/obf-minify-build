export interface BuildOptions {
  /** Folder with the source files. Default: `"src"`. */
  src?: string;
  /** Folder for the result, deleted and created again by every build. Default: `"build"`. */
  out?: string;
  /** Base for `src`, `out`, `obfuscator.json`, and TypeScript. Default: `process.cwd()`. */
  cwd?: string;
  /** Put local styles inside the HTML. */
  inlineCss?: boolean;
  /** Put local scripts inside the HTML. */
  inlineJs?: boolean;
  /** `inlineCss` and `inlineJs` together. */
  inlineAll?: boolean;
  /** Create a simple `index.html` when there is no HTML. */
  generateIndex?: boolean;
  /** Keep all file names. Sites with a service worker need it. */
  noHash?: boolean;
  /** Keep the names of files whose path contains one of the values. */
  noHashFor?: string[];
  /** Compress JavaScript without encoding strings and renaming. */
  skipObfuscation?: boolean;
  /** The same for files whose path contains one of the values. */
  skipObfuscationFor?: string[];
}

export interface BuildResult {
  /** Absolute path of the source folder. */
  sourceDir: string;
  /** Absolute path of the result. */
  outputDir: string;
  /** Number of files of each kind. */
  files: {
    html: number;
    css: number;
    js: number;
    assets: number;
    copied: number;
  };
  /** Size of all HTML, CSS, and JavaScript files in bytes, before and after. */
  sizes: {
    source: number;
    output: number;
  };
  /** Old path to new path of every renamed file. */
  manifest: Record<string, string>;
  /** Problems that did not stop the build. */
  warnings: string[];
}

export function build(options?: BuildOptions): Promise<BuildResult>;
