# `dataAwsccAmplifygen3Environment` Submodule <a name="`dataAwsccAmplifygen3Environment` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3Environment <a name="DataAwsccAmplifygen3Environment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment(scope: Construct, id: string, config: DataAwsccAmplifygen3EnvironmentConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig">DataAwsccAmplifygen3EnvironmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig">DataAwsccAmplifygen3EnvironmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccAmplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccAmplifygen3Environment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccAmplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName">appName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn">environmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName">environmentName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs">wafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.appName"></a>

```typescript
public readonly appName: string;
```

- *Type:* string

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.backend"></a>

```typescript
public readonly backend: DataAwsccAmplifygen3EnvironmentBackendOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference">DataAwsccAmplifygen3EnvironmentBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentArn"></a>

```typescript
public readonly environmentArn: string;
```

- *Type:* string

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentName"></a>

```typescript
public readonly environmentName: string;
```

- *Type:* string

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

---

##### `environmentRolePermissionMode`<sup>Required</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `gradualRolloutConfig`<sup>Required</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `networkConfig`<sup>Required</sup> <a name="networkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.networkConfig"></a>

```typescript
public readonly networkConfig: DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tags"></a>

```typescript
public readonly tags: DataAwsccAmplifygen3EnvironmentTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList">DataAwsccAmplifygen3EnvironmentTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `wafLogConfigs`<sup>Required</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: DataAwsccAmplifygen3EnvironmentWafLogConfigsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList">DataAwsccAmplifygen3EnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.web"></a>

```typescript
public readonly web: DataAwsccAmplifygen3EnvironmentWebOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference">DataAwsccAmplifygen3EnvironmentWebOutputReference</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3Environment.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3EnvironmentBackend <a name="DataAwsccAmplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentBackend: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend = { ... }
```


### DataAwsccAmplifygen3EnvironmentBackendDatabase <a name="DataAwsccAmplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentBackendDatabase: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase = { ... }
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config = { ... }
```


### DataAwsccAmplifygen3EnvironmentConfig <a name="DataAwsccAmplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_environment#id DataAwsccAmplifygen3Environment#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3EnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentEnvironmentVariables: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables = { ... }
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentGradualRolloutConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentNetworkConfig <a name="DataAwsccAmplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentNetworkConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentSourceConfig <a name="DataAwsccAmplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentSourceConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentSourceConfigGitSource: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource = { ... }
```


### DataAwsccAmplifygen3EnvironmentTags <a name="DataAwsccAmplifygen3EnvironmentTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentTags: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags = { ... }
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWafLogConfigs: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs = { ... }
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config = { ... }
```


### DataAwsccAmplifygen3EnvironmentWeb <a name="DataAwsccAmplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWeb: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb = { ... }
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWebAccessLogConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config = { ... }
```


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig = { ... }
```


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

const dataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig: dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `backupRetentionDays`<sup>Required</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

---

##### `maxBackendCapacityUnits`<sup>Required</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentBackendDatabase;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabase">DataAwsccAmplifygen3EnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3EnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.database"></a>

```typescript
public readonly database: DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `databaseLogConfig`<sup>Required</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentBackend;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentBackend">DataAwsccAmplifygen3EnvironmentBackend</a>

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```typescript
public get(index: number): DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentEnvironmentVariables;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentEnvironmentVariables">DataAwsccAmplifygen3EnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `presetConfig`<sup>Required</sup> <a name="presetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```typescript
public readonly presetConfig: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentGradualRolloutConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `buildNetworkConnectorArn`<sup>Required</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

---

##### `computeNetworkConnectorArn`<sup>Required</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentNetworkConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentNetworkConfig">DataAwsccAmplifygen3EnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `branchMatchPatterns`<sup>Required</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

---

##### `deploymentTriggerEvents`<sup>Required</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentSourceConfigGitSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSource">DataAwsccAmplifygen3EnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `gitSource`<sup>Required</sup> <a name="gitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```typescript
public readonly gitSource: DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentSourceConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentSourceConfig">DataAwsccAmplifygen3EnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3EnvironmentTagsList <a name="DataAwsccAmplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get"></a>

```typescript
public get(index: number): DataAwsccAmplifygen3EnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentTagsOutputReference <a name="DataAwsccAmplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentTags;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentTags">DataAwsccAmplifygen3EnvironmentTags</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get"></a>

```typescript
public get(index: number): DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWafLogConfigs;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigs">DataAwsccAmplifygen3EnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWebAccessLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfig">DataAwsccAmplifygen3EnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routingMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `routingMode`<sup>Required</sup> <a name="routingMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3EnvironmentWebOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessLogConfig`<sup>Required</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environmentAliasConfig`<sup>Required</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skewProtectionConfig`<sup>Required</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWeb;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWeb">DataAwsccAmplifygen3EnvironmentWeb</a>

---


### DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```typescript
import { dataAwsccAmplifygen3Environment } from '@cdktn/provider-awscc'

new dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cookieMaxAgeSeconds`<sup>Required</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3Environment.DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3EnvironmentWebSkewProtectionConfig</a>

---



