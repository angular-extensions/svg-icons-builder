import { Tree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import * as path from 'path';

describe('ng-generate-icon-lib', () => {
  it('validates the options and generates an icon module', async () => {
    const runner = new SchematicTestRunner('schematics', path.join(__dirname, '../collection.json'));
    const tree = Tree.empty();
    tree.create(
      '/angular.json',
      JSON.stringify({
        projects: { demo: { projectType: 'library', sourceRoot: 'projects/demo/src' } },
      })
    );

    const result = await runner
      .runSchematicAsync(
        'ng-generate-icon-lib',
        {
          project: 'demo',
          name: 'icons',
          iconType: 'IconName',
          iconInterface: 'Icon',
          iconImportPath: 'demo-icons',
          defaultIconSize: '24',
          installLibrary: false,
        },
        tree
      )
      .toPromise();

    expect(result.exists('/projects/demo/src/lib/icons/icons.module.ts')).toBe(true);
  });
});
