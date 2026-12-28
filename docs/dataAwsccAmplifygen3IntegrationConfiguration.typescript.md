# `dataAwsccAmplifygen3IntegrationConfiguration` Submodule <a name="`dataAwsccAmplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3IntegrationConfiguration <a name="DataAwsccAmplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration(scope: Construct, id: string, config: DataAwsccAmplifygen3IntegrationConfigurationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig">DataAwsccAmplifygen3IntegrationConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig">DataAwsccAmplifygen3IntegrationConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccAmplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccAmplifygen3IntegrationConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccAmplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn">integrationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName">integrationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId">integrationTypeId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `integrationArn`<sup>Required</sup> <a name="integrationArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationArn"></a>

```typescript
public readonly integrationArn: string;
```

- *Type:* string

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationName"></a>

```typescript
public readonly integrationName: string;
```

- *Type:* string

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```typescript
public readonly integrationTypeId: string;
```

- *Type:* string

---

##### `resourceConfiguration`<sup>Required</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```typescript
public readonly resourceConfiguration: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tags"></a>

```typescript
public readonly tags: DataAwsccAmplifygen3IntegrationConfigurationTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList">DataAwsccAmplifygen3IntegrationConfigurationTagsList</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3IntegrationConfigurationConfig <a name="DataAwsccAmplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationConfig: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_integration_configuration#id | DataAwsccAmplifygen3IntegrationConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3 = { ... }
```


### DataAwsccAmplifygen3IntegrationConfigurationTags <a name="DataAwsccAmplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3IntegrationConfigurationTags: dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```typescript
public get(index: number): DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">keyOverride</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `keyOverride`<sup>Required</sup> <a name="keyOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```typescript
public readonly keyOverride: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables">DataAwsccAmplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">modelId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">regionName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `modelId`<sup>Required</sup> <a name="modelId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```typescript
public readonly modelId: string;
```

- *Type:* string

---

##### `regionName`<sup>Required</sup> <a name="regionName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```typescript
public readonly regionName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">resourceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `resourceArn`<sup>Required</sup> <a name="resourceArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```typescript
public readonly resourceArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">clusterArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">databaseUser</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `clusterArn`<sup>Required</sup> <a name="clusterArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```typescript
public readonly clusterArn: string;
```

- *Type:* string

---

##### `databaseUser`<sup>Required</sup> <a name="databaseUser" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```typescript
public readonly databaseUser: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bedrock`<sup>Required</sup> <a name="bedrock" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```typescript
public readonly bedrock: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```typescript
public readonly custom: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `dsql`<sup>Required</sup> <a name="dsql" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```typescript
public readonly dsql: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```typescript
public readonly s3: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration">DataAwsccAmplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3">DataAwsccAmplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsList <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get"></a>

```typescript
public get(index: number): DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference <a name="DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3IntegrationConfiguration } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3IntegrationConfigurationTags;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3IntegrationConfiguration.DataAwsccAmplifygen3IntegrationConfigurationTags">DataAwsccAmplifygen3IntegrationConfigurationTags</a>

---



