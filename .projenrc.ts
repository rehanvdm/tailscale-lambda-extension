import { awscdk, javascript } from 'projen';
import { PullRequestLintTrigger } from 'projen/lib/github';
import { ArrowParens, TrailingComma } from 'projen/lib/javascript';

const project = new awscdk.AwsCdkConstructLibrary({
  author: 'rehanvdm',
  authorAddress: 'rehan.vdm4+github-tailscale-lambda-extension@gmail.com',
  cdkVersion: '2.225.0',
  constructsVersion: '10.5.1',
  defaultReleaseBranch: 'main',
  depsUpgrade: false,
  jsiiVersion: '~7.1.0',
  // jsii brings its own TypeScript 7 compiler. ts-node, ts-jest and eslint do not support TypeScript 7 yet.
  typescriptVersion: '~6.0.0',
  name: 'tailscale-lambda-extension',
  packageManager: javascript.NodePackageManager.NPM,
  projenrcTs: true,
  repositoryUrl: 'https://github.com/rehanvdm/tailscale-lambda-extension.git',
  prettierOptions: {
    settings: {
      printWidth: 120,
      useTabs: false,
      tabWidth: 2,
      semi: true,
      singleQuote: true,
      bracketSpacing: true,
      trailingComma: TrailingComma.ES5,
      arrowParens: ArrowParens.ALWAYS,
    },
  },
  pullRequestTemplate: false,
  githubOptions: {
    pullRequestLintOptions: {
      // GitHub blocks the default, pull_request_target, on public repos.
      trigger: PullRequestLintTrigger.PULL_REQUEST,
      semanticTitleOptions: {
        types: ['feat', 'fix', 'docs', 'ci', 'chore'],
      },
    },
  },
  workflowNodeVersion: '24',
  // deps: [],                /* Runtime dependencies of this module. */
  // description: undefined,  /* The description is just a string that helps people understand the purpose of the package. */
  devDeps: ['husky'], /* Build dependencies for this module. */
  npmTrustedPublishing: true,
  publishToPypi: {
    distName: 'tailscale_lambda_extension',
    module: 'tailscale_lambda_extension',
  },
});
project.package.addEngine('node', '~24.*');
project.package.addEngine('npm', '~11.*');

// Only run husky if not in CI, in the post install script
project.package.setScript('prepare', 'if [ "$CI" = "true" ]; then echo "CI detected, not running husky"; else husky; fi');

project.gitignore.addPatterns('.idea');
project.gitignore.addPatterns('*.js');
project.gitignore.addPatterns('*.d.ts');
project.gitignore.addPatterns('*.DS_Store');

project.compileTask.exec('cd src/tailscale-extension && find . -name ".DS_Store" -delete && zip -r tailscale-extension.zip extensions');
project.compileTask.exec('mv src/tailscale-extension/tailscale-extension.zip lib/tailscale-extension.zip');
project.synth();