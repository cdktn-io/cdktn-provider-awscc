# `dataAwsccSecurityhubInsight` Submodule <a name="`dataAwsccSecurityhubInsight` Submodule" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccSecurityhubInsight <a name="DataAwsccSecurityhubInsight" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight | awscc_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight(scope: Construct, id: string, config: DataAwsccSecurityhubInsightConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig">DataAwsccSecurityhubInsightConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig">DataAwsccSecurityhubInsightConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccSecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccSecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccSecurityhubInsight to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccSecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccSecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference">DataAwsccSecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.groupByAttribute">groupByAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.insightArn">insightArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.filters"></a>

```typescript
public readonly filters: DataAwsccSecurityhubInsightFiltersOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference">DataAwsccSecurityhubInsightFiltersOutputReference</a>

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.groupByAttribute"></a>

```typescript
public readonly groupByAttribute: string;
```

- *Type:* string

---

##### `insightArn`<sup>Required</sup> <a name="insightArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.insightArn"></a>

```typescript
public readonly insightArn: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsight.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccSecurityhubInsightConfig <a name="DataAwsccSecurityhubInsightConfig" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightConfig: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/securityhub_insight#id | DataAwsccSecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccSecurityhubInsightFilters <a name="DataAwsccSecurityhubInsightFilters" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFilters: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters = { ... }
```


### DataAwsccSecurityhubInsightFiltersAwsAccountId <a name="DataAwsccSecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersAwsAccountId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountId = { ... }
```


### DataAwsccSecurityhubInsightFiltersAwsAccountName <a name="DataAwsccSecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersAwsAccountName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersAwsAccountName = { ... }
```


### DataAwsccSecurityhubInsightFiltersCompanyName <a name="DataAwsccSecurityhubInsightFiltersCompanyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCompanyName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersCompanyName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCompanyName = { ... }
```


### DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceAssociatedStandardsId = { ... }
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersComplianceSecurityControlId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlId = { ... }
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersName = { ... }
```


### DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceSecurityControlParametersValue = { ... }
```


### DataAwsccSecurityhubInsightFiltersComplianceStatus <a name="DataAwsccSecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersComplianceStatus: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersComplianceStatus = { ... }
```


### DataAwsccSecurityhubInsightFiltersConfidence <a name="DataAwsccSecurityhubInsightFiltersConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersConfidence: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence = { ... }
```


### DataAwsccSecurityhubInsightFiltersCreatedAt <a name="DataAwsccSecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersCreatedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersCreatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersCreatedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersCriticality <a name="DataAwsccSecurityhubInsightFiltersCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCriticality.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersCriticality: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCriticality = { ... }
```


### DataAwsccSecurityhubInsightFiltersDescription <a name="DataAwsccSecurityhubInsightFiltersDescription" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersDescription.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersDescription: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersDescription = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsConfidence = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsCriticality = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityLabel = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal = { ... }
```


### DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes <a name="DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFindingProviderFieldsTypes = { ... }
```


### DataAwsccSecurityhubInsightFiltersFirstObservedAt <a name="DataAwsccSecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFirstObservedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersFirstObservedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersGeneratorId <a name="DataAwsccSecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersGeneratorId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersGeneratorId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersGeneratorId = { ... }
```


### DataAwsccSecurityhubInsightFiltersId <a name="DataAwsccSecurityhubInsightFiltersId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId = { ... }
```


### DataAwsccSecurityhubInsightFiltersKeyword <a name="DataAwsccSecurityhubInsightFiltersKeyword" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersKeyword: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword = { ... }
```


### DataAwsccSecurityhubInsightFiltersLastObservedAt <a name="DataAwsccSecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersLastObservedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersLastObservedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersLastObservedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersMalwareName <a name="DataAwsccSecurityhubInsightFiltersMalwareName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersMalwareName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareName = { ... }
```


### DataAwsccSecurityhubInsightFiltersMalwarePath <a name="DataAwsccSecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwarePath.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersMalwarePath: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwarePath = { ... }
```


### DataAwsccSecurityhubInsightFiltersMalwareState <a name="DataAwsccSecurityhubInsightFiltersMalwareState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareState.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersMalwareState: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareState = { ... }
```


### DataAwsccSecurityhubInsightFiltersMalwareType <a name="DataAwsccSecurityhubInsightFiltersMalwareType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareType.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersMalwareType: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersMalwareType = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkDestinationDomain: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationDomain = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4 <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV4 = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6 <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationIpV6 = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkDestinationPort <a name="DataAwsccSecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkDestinationPort: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDestinationPort = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkDirection <a name="DataAwsccSecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkDirection: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkDirection = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkProtocol <a name="DataAwsccSecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkProtocol: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkProtocol = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceDomain <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkSourceDomain: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceDomain = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkSourceIpV4: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4 = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6 <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkSourceIpV6: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV6 = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkSourceMac <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkSourceMac: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceMac = { ... }
```


### DataAwsccSecurityhubInsightFiltersNetworkSourcePort <a name="DataAwsccSecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNetworkSourcePort: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourcePort = { ... }
```


### DataAwsccSecurityhubInsightFiltersNoteText <a name="DataAwsccSecurityhubInsightFiltersNoteText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteText.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNoteText: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteText = { ... }
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedAt <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNoteUpdatedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersNoteUpdatedBy <a name="DataAwsccSecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersNoteUpdatedBy: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNoteUpdatedBy = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessLaunchedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessLaunchedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessName <a name="DataAwsccSecurityhubInsightFiltersProcessName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessName = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessParentPid <a name="DataAwsccSecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessParentPid: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessParentPid = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessPath <a name="DataAwsccSecurityhubInsightFiltersProcessPath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPath.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessPath: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPath = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessPid <a name="DataAwsccSecurityhubInsightFiltersProcessPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPid.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessPid: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessPid = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessTerminatedAt <a name="DataAwsccSecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessTerminatedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProcessTerminatedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersProductArn <a name="DataAwsccSecurityhubInsightFiltersProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductArn.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProductArn: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductArn = { ... }
```


### DataAwsccSecurityhubInsightFiltersProductFields <a name="DataAwsccSecurityhubInsightFiltersProductFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductFields.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProductFields: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductFields = { ... }
```


### DataAwsccSecurityhubInsightFiltersProductName <a name="DataAwsccSecurityhubInsightFiltersProductName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersProductName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersProductName = { ... }
```


### DataAwsccSecurityhubInsightFiltersRecommendationText <a name="DataAwsccSecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecommendationText.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersRecommendationText: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecommendationText = { ... }
```


### DataAwsccSecurityhubInsightFiltersRecordState <a name="DataAwsccSecurityhubInsightFiltersRecordState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecordState.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersRecordState: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRecordState = { ... }
```


### DataAwsccSecurityhubInsightFiltersRegion <a name="DataAwsccSecurityhubInsightFiltersRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRegion.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersRegion: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRegion = { ... }
```


### DataAwsccSecurityhubInsightFiltersRelatedFindingsId <a name="DataAwsccSecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersRelatedFindingsId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsId = { ... }
```


### DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn <a name="DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersRelatedFindingsProductArn = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceApplicationArn <a name="DataAwsccSecurityhubInsightFiltersResourceApplicationArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceApplicationArn: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationArn = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceApplicationName <a name="DataAwsccSecurityhubInsightFiltersResourceApplicationName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceApplicationName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceApplicationName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceImageId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceKeyName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceType = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsEc2InstanceVpcId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyStatus = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamAccessKeyUserName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsIamUserUserName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceAwsS3BucketOwnerName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceContainerImageId <a name="DataAwsccSecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceContainerImageId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceContainerImageName <a name="DataAwsccSecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceContainerImageName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerImageName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt <a name="DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerLaunchedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceContainerName <a name="DataAwsccSecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceContainerName: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceContainerName = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceDetailsOther <a name="DataAwsccSecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceDetailsOther: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceDetailsOther = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceId <a name="DataAwsccSecurityhubInsightFiltersResourceId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceId.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceId: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceId = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourcePartition <a name="DataAwsccSecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourcePartition.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourcePartition: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourcePartition = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceRegion <a name="DataAwsccSecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceRegion.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceRegion: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceRegion = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceTags <a name="DataAwsccSecurityhubInsightFiltersResourceTags" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceTags: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags = { ... }
```


### DataAwsccSecurityhubInsightFiltersResourceType <a name="DataAwsccSecurityhubInsightFiltersResourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceType.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersResourceType: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceType = { ... }
```


### DataAwsccSecurityhubInsightFiltersSample <a name="DataAwsccSecurityhubInsightFiltersSample" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersSample: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample = { ... }
```


### DataAwsccSecurityhubInsightFiltersSeverityLabel <a name="DataAwsccSecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersSeverityLabel: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityLabel = { ... }
```


### DataAwsccSecurityhubInsightFiltersSeverityNormalized <a name="DataAwsccSecurityhubInsightFiltersSeverityNormalized" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersSeverityNormalized: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityNormalized = { ... }
```


### DataAwsccSecurityhubInsightFiltersSeverityProduct <a name="DataAwsccSecurityhubInsightFiltersSeverityProduct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityProduct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityProduct.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersSeverityProduct: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSeverityProduct = { ... }
```


### DataAwsccSecurityhubInsightFiltersSourceUrl <a name="DataAwsccSecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSourceUrl.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersSourceUrl: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSourceUrl = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorCategory = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSource = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorSourceUrl = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorType = { ... }
```


### DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue <a name="DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersThreatIntelIndicatorValue = { ... }
```


### DataAwsccSecurityhubInsightFiltersTitle <a name="DataAwsccSecurityhubInsightFiltersTitle" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersTitle.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersTitle: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersTitle = { ... }
```


### DataAwsccSecurityhubInsightFiltersType <a name="DataAwsccSecurityhubInsightFiltersType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersType.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersType: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersType = { ... }
```


### DataAwsccSecurityhubInsightFiltersUpdatedAt <a name="DataAwsccSecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersUpdatedAt: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAt = { ... }
```


### DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange <a name="DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersUpdatedAtDateRange: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUpdatedAtDateRange = { ... }
```


### DataAwsccSecurityhubInsightFiltersUserDefinedFields <a name="DataAwsccSecurityhubInsightFiltersUserDefinedFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersUserDefinedFields: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersUserDefinedFields = { ... }
```


### DataAwsccSecurityhubInsightFiltersVerificationState <a name="DataAwsccSecurityhubInsightFiltersVerificationState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVerificationState.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersVerificationState: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVerificationState = { ... }
```


### DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable <a name="DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesExploitAvailable = { ... }
```


### DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable <a name="DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersVulnerabilitiesFixAvailable = { ... }
```


### DataAwsccSecurityhubInsightFiltersWorkflowState <a name="DataAwsccSecurityhubInsightFiltersWorkflowState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowState.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersWorkflowState: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowState = { ... }
```


### DataAwsccSecurityhubInsightFiltersWorkflowStatus <a name="DataAwsccSecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

const dataAwsccSecurityhubInsightFiltersWorkflowStatus: dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersWorkflowStatus = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccSecurityhubInsightFiltersConfidenceList <a name="DataAwsccSecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersConfidenceOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersConfidenceOutputReference <a name="DataAwsccSecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.eq">eq</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.gte">gte</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.lte">lte</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence">DataAwsccSecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `eq`<sup>Required</sup> <a name="eq" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

---

##### `gte`<sup>Required</sup> <a name="gte" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

---

##### `lte`<sup>Required</sup> <a name="lte" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersConfidence;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidence">DataAwsccSecurityhubInsightFiltersConfidence</a>

---


### DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">unit</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">value</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange">DataAwsccSecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersCreatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRange">DataAwsccSecurityhubInsightFiltersCreatedAtDateRange</a>

---


### DataAwsccSecurityhubInsightFiltersCreatedAtList <a name="DataAwsccSecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference <a name="DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference">DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.end">end</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.start">start</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt">DataAwsccSecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `dateRange`<sup>Required</sup> <a name="dateRange" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```typescript
public readonly dateRange: DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference">DataAwsccSecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `end`<sup>Required</sup> <a name="end" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

---

##### `start`<sup>Required</sup> <a name="start" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersCreatedAt;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAt">DataAwsccSecurityhubInsightFiltersCreatedAt</a>

---


### DataAwsccSecurityhubInsightFiltersIdList <a name="DataAwsccSecurityhubInsightFiltersIdList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersIdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersIdOutputReference <a name="DataAwsccSecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.comparison">comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId">DataAwsccSecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersId;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersId">DataAwsccSecurityhubInsightFiltersId</a>

---


### DataAwsccSecurityhubInsightFiltersKeywordList <a name="DataAwsccSecurityhubInsightFiltersKeywordList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersKeywordOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersKeywordOutputReference <a name="DataAwsccSecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword">DataAwsccSecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersKeyword;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeyword">DataAwsccSecurityhubInsightFiltersKeyword</a>

---


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference <a name="DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr">cidr</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4</a>

---


### DataAwsccSecurityhubInsightFiltersOutputReference <a name="DataAwsccSecurityhubInsightFiltersOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountId">awsAccountId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountName">awsAccountName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.companyName">companyName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">complianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">complianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">complianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">complianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceStatus">complianceStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.confidence">confidence</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.createdAt">createdAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.criticality">criticality</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.description">description</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">findingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">findingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">findingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">findingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">findingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">findingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">findingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.firstObservedAt">firstObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.generatorId">generatorId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.id">id</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.keyword">keyword</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList">DataAwsccSecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.lastObservedAt">lastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareName">malwareName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwarePath">malwarePath</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareState">malwareState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareType">malwareType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">networkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4">networkDestinationIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6">networkDestinationIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationPort">networkDestinationPort</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDirection">networkDirection</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkProtocol">networkProtocol</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceDomain">networkSourceDomain</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV4">networkSourceIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV6">networkSourceIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceMac">networkSourceMac</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourcePort">networkSourcePort</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteText">noteText</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">noteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">noteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processLaunchedAt">processLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processName">processName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processParentPid">processParentPid</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPath">processPath</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPid">processPid</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processTerminatedAt">processTerminatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productArn">productArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productFields">productFields</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productName">productName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recommendationText">recommendationText</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recordState">recordState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.region">region</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsId">relatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">relatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationArn">resourceApplicationArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationName">resourceApplicationName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">resourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">resourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses">resourceAwsEc2InstanceIpV4Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses">resourceAwsEc2InstanceIpV6Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">resourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">resourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">resourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">resourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">resourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">resourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName">resourceAwsIamAccessKeyPrincipalName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">resourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">resourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName">resourceAwsIamUserUserName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">resourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">resourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">resourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">resourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">resourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerName">resourceContainerName</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">resourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceId">resourceId</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourcePartition">resourcePartition</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceRegion">resourceRegion</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceTags">resourceTags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceType">resourceType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sample">sample</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList">DataAwsccSecurityhubInsightFiltersSampleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityLabel">severityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityNormalized">severityNormalized</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityProduct">severityProduct</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sourceUrl">sourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">threatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">threatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">threatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">threatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">threatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">threatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.title">title</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.type">type</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.updatedAt">updatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.userDefinedFields">userDefinedFields</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.verificationState">verificationState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable">vulnerabilitiesExploitAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable">vulnerabilitiesFixAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowState">workflowState</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowStatus">workflowStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters">DataAwsccSecurityhubInsightFilters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `awsAccountId`<sup>Required</sup> <a name="awsAccountId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```typescript
public readonly awsAccountId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `awsAccountName`<sup>Required</sup> <a name="awsAccountName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```typescript
public readonly awsAccountName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `companyName`<sup>Required</sup> <a name="companyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.companyName"></a>

```typescript
public readonly companyName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `complianceAssociatedStandardsId`<sup>Required</sup> <a name="complianceAssociatedStandardsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```typescript
public readonly complianceAssociatedStandardsId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlId`<sup>Required</sup> <a name="complianceSecurityControlId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```typescript
public readonly complianceSecurityControlId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersName`<sup>Required</sup> <a name="complianceSecurityControlParametersName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```typescript
public readonly complianceSecurityControlParametersName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersValue`<sup>Required</sup> <a name="complianceSecurityControlParametersValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```typescript
public readonly complianceSecurityControlParametersValue: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `complianceStatus`<sup>Required</sup> <a name="complianceStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```typescript
public readonly complianceStatus: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `confidence`<sup>Required</sup> <a name="confidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.confidence"></a>

```typescript
public readonly confidence: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```typescript
public readonly createdAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `criticality`<sup>Required</sup> <a name="criticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.criticality"></a>

```typescript
public readonly criticality: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.description"></a>

```typescript
public readonly description: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsConfidence`<sup>Required</sup> <a name="findingProviderFieldsConfidence" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```typescript
public readonly findingProviderFieldsConfidence: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsCriticality`<sup>Required</sup> <a name="findingProviderFieldsCriticality" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```typescript
public readonly findingProviderFieldsCriticality: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsProductArn: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="findingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```typescript
public readonly findingProviderFieldsSeverityLabel: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="findingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```typescript
public readonly findingProviderFieldsSeverityOriginal: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsTypes`<sup>Required</sup> <a name="findingProviderFieldsTypes" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```typescript
public readonly findingProviderFieldsTypes: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `firstObservedAt`<sup>Required</sup> <a name="firstObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```typescript
public readonly firstObservedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `generatorId`<sup>Required</sup> <a name="generatorId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```typescript
public readonly generatorId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.id"></a>

```typescript
public readonly id: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `keyword`<sup>Required</sup> <a name="keyword" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.keyword"></a>

```typescript
public readonly keyword: DataAwsccSecurityhubInsightFiltersKeywordList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersKeywordList">DataAwsccSecurityhubInsightFiltersKeywordList</a>

---

##### `lastObservedAt`<sup>Required</sup> <a name="lastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```typescript
public readonly lastObservedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `malwareName`<sup>Required</sup> <a name="malwareName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```typescript
public readonly malwareName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `malwarePath`<sup>Required</sup> <a name="malwarePath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```typescript
public readonly malwarePath: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `malwareState`<sup>Required</sup> <a name="malwareState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```typescript
public readonly malwareState: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `malwareType`<sup>Required</sup> <a name="malwareType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```typescript
public readonly malwareType: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationDomain`<sup>Required</sup> <a name="networkDestinationDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```typescript
public readonly networkDestinationDomain: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationIpV4`<sup>Required</sup> <a name="networkDestinationIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4"></a>

```typescript
public readonly networkDestinationIpV4: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkDestinationIpV6`<sup>Required</sup> <a name="networkDestinationIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6"></a>

```typescript
public readonly networkDestinationIpV6: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkDestinationPort`<sup>Required</sup> <a name="networkDestinationPort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```typescript
public readonly networkDestinationPort: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `networkDirection`<sup>Required</sup> <a name="networkDirection" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```typescript
public readonly networkDirection: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkProtocol`<sup>Required</sup> <a name="networkProtocol" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```typescript
public readonly networkProtocol: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkSourceDomain`<sup>Required</sup> <a name="networkSourceDomain" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```typescript
public readonly networkSourceDomain: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkSourceIpV4`<sup>Required</sup> <a name="networkSourceIpV4" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV4"></a>

```typescript
public readonly networkSourceIpV4: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkSourceIpV6`<sup>Required</sup> <a name="networkSourceIpV6" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceIpV6"></a>

```typescript
public readonly networkSourceIpV6: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkSourceMac`<sup>Required</sup> <a name="networkSourceMac" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```typescript
public readonly networkSourceMac: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `networkSourcePort`<sup>Required</sup> <a name="networkSourcePort" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```typescript
public readonly networkSourcePort: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `noteText`<sup>Required</sup> <a name="noteText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteText"></a>

```typescript
public readonly noteText: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `noteUpdatedAt`<sup>Required</sup> <a name="noteUpdatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```typescript
public readonly noteUpdatedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `noteUpdatedBy`<sup>Required</sup> <a name="noteUpdatedBy" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```typescript
public readonly noteUpdatedBy: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `processLaunchedAt`<sup>Required</sup> <a name="processLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```typescript
public readonly processLaunchedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `processName`<sup>Required</sup> <a name="processName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processName"></a>

```typescript
public readonly processName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `processParentPid`<sup>Required</sup> <a name="processParentPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```typescript
public readonly processParentPid: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `processPath`<sup>Required</sup> <a name="processPath" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPath"></a>

```typescript
public readonly processPath: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `processPid`<sup>Required</sup> <a name="processPid" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processPid"></a>

```typescript
public readonly processPid: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `processTerminatedAt`<sup>Required</sup> <a name="processTerminatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```typescript
public readonly processTerminatedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `productArn`<sup>Required</sup> <a name="productArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productArn"></a>

```typescript
public readonly productArn: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `productFields`<sup>Required</sup> <a name="productFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productFields"></a>

```typescript
public readonly productFields: DataAwsccSecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `productName`<sup>Required</sup> <a name="productName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.productName"></a>

```typescript
public readonly productName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `recommendationText`<sup>Required</sup> <a name="recommendationText" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```typescript
public readonly recommendationText: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `recordState`<sup>Required</sup> <a name="recordState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.recordState"></a>

```typescript
public readonly recordState: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.region"></a>

```typescript
public readonly region: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsId`<sup>Required</sup> <a name="relatedFindingsId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```typescript
public readonly relatedFindingsId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsProductArn`<sup>Required</sup> <a name="relatedFindingsProductArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```typescript
public readonly relatedFindingsProductArn: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceApplicationArn`<sup>Required</sup> <a name="resourceApplicationArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationArn"></a>

```typescript
public readonly resourceApplicationArn: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceApplicationName`<sup>Required</sup> <a name="resourceApplicationName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceApplicationName"></a>

```typescript
public readonly resourceApplicationName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```typescript
public readonly resourceAwsEc2InstanceIamInstanceProfileArn: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="resourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```typescript
public readonly resourceAwsEc2InstanceImageId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIpV4Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV4Addresses: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `resourceAwsEc2InstanceIpV6Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV6Addresses: DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List">DataAwsccSecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `resourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="resourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```typescript
public readonly resourceAwsEc2InstanceKeyName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="resourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```typescript
public readonly resourceAwsEc2InstanceLaunchedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="resourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```typescript
public readonly resourceAwsEc2InstanceSubnetId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceType`<sup>Required</sup> <a name="resourceAwsEc2InstanceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```typescript
public readonly resourceAwsEc2InstanceType: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="resourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```typescript
public readonly resourceAwsEc2InstanceVpcId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="resourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```typescript
public readonly resourceAwsIamAccessKeyCreatedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsIamAccessKeyPrincipalName`<sup>Required</sup> <a name="resourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName"></a>

```typescript
public readonly resourceAwsIamAccessKeyPrincipalName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="resourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```typescript
public readonly resourceAwsIamAccessKeyStatus: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="resourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```typescript
public readonly resourceAwsIamAccessKeyUserName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamUserUserName`<sup>Required</sup> <a name="resourceAwsIamUserUserName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName"></a>

```typescript
public readonly resourceAwsIamUserUserName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```typescript
public readonly resourceAwsS3BucketOwnerId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```typescript
public readonly resourceAwsS3BucketOwnerName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageId`<sup>Required</sup> <a name="resourceContainerImageId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```typescript
public readonly resourceContainerImageId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageName`<sup>Required</sup> <a name="resourceContainerImageName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```typescript
public readonly resourceContainerImageName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerLaunchedAt`<sup>Required</sup> <a name="resourceContainerLaunchedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```typescript
public readonly resourceContainerLaunchedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceContainerName`<sup>Required</sup> <a name="resourceContainerName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```typescript
public readonly resourceContainerName: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceDetailsOther`<sup>Required</sup> <a name="resourceDetailsOther" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```typescript
public readonly resourceDetailsOther: DataAwsccSecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceId`<sup>Required</sup> <a name="resourceId" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```typescript
public readonly resourceId: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourcePartition`<sup>Required</sup> <a name="resourcePartition" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```typescript
public readonly resourcePartition: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceRegion`<sup>Required</sup> <a name="resourceRegion" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```typescript
public readonly resourceRegion: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `resourceTags`<sup>Required</sup> <a name="resourceTags" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```typescript
public readonly resourceTags: DataAwsccSecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceType`<sup>Required</sup> <a name="resourceType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```typescript
public readonly resourceType: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `sample`<sup>Required</sup> <a name="sample" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sample"></a>

```typescript
public readonly sample: DataAwsccSecurityhubInsightFiltersSampleList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList">DataAwsccSecurityhubInsightFiltersSampleList</a>

---

##### `severityLabel`<sup>Required</sup> <a name="severityLabel" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```typescript
public readonly severityLabel: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `severityNormalized`<sup>Required</sup> <a name="severityNormalized" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityNormalized"></a>

```typescript
public readonly severityNormalized: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `severityProduct`<sup>Required</sup> <a name="severityProduct" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.severityProduct"></a>

```typescript
public readonly severityProduct: DataAwsccSecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersConfidenceList">DataAwsccSecurityhubInsightFiltersConfidenceList</a>

---

##### `sourceUrl`<sup>Required</sup> <a name="sourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```typescript
public readonly sourceUrl: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorCategory`<sup>Required</sup> <a name="threatIntelIndicatorCategory" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```typescript
public readonly threatIntelIndicatorCategory: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="threatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```typescript
public readonly threatIntelIndicatorLastObservedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `threatIntelIndicatorSource`<sup>Required</sup> <a name="threatIntelIndicatorSource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```typescript
public readonly threatIntelIndicatorSource: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="threatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```typescript
public readonly threatIntelIndicatorSourceUrl: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorType`<sup>Required</sup> <a name="threatIntelIndicatorType" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```typescript
public readonly threatIntelIndicatorType: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorValue`<sup>Required</sup> <a name="threatIntelIndicatorValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```typescript
public readonly threatIntelIndicatorValue: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.title"></a>

```typescript
public readonly title: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.type"></a>

```typescript
public readonly type: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: DataAwsccSecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersCreatedAtList">DataAwsccSecurityhubInsightFiltersCreatedAtList</a>

---

##### `userDefinedFields`<sup>Required</sup> <a name="userDefinedFields" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.userDefinedFields"></a>

```typescript
public readonly userDefinedFields: DataAwsccSecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList">DataAwsccSecurityhubInsightFiltersResourceTagsList</a>

---

##### `verificationState`<sup>Required</sup> <a name="verificationState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```typescript
public readonly verificationState: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `vulnerabilitiesExploitAvailable`<sup>Required</sup> <a name="vulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable"></a>

```typescript
public readonly vulnerabilitiesExploitAvailable: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `vulnerabilitiesFixAvailable`<sup>Required</sup> <a name="vulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable"></a>

```typescript
public readonly vulnerabilitiesFixAvailable: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `workflowState`<sup>Required</sup> <a name="workflowState" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowState"></a>

```typescript
public readonly workflowState: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `workflowStatus`<sup>Required</sup> <a name="workflowStatus" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```typescript
public readonly workflowStatus: DataAwsccSecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersIdList">DataAwsccSecurityhubInsightFiltersIdList</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFilters;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFilters">DataAwsccSecurityhubInsightFilters</a>

---


### DataAwsccSecurityhubInsightFiltersResourceTagsList <a name="DataAwsccSecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference <a name="DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags">DataAwsccSecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersResourceTags;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersResourceTags">DataAwsccSecurityhubInsightFiltersResourceTags</a>

---


### DataAwsccSecurityhubInsightFiltersSampleList <a name="DataAwsccSecurityhubInsightFiltersSampleList" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get"></a>

```typescript
public get(index: number): DataAwsccSecurityhubInsightFiltersSampleOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccSecurityhubInsightFiltersSampleOutputReference <a name="DataAwsccSecurityhubInsightFiltersSampleOutputReference" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer"></a>

```typescript
import { dataAwsccSecurityhubInsight } from '@cdktn/provider-awscc'

new dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.value">value</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample">DataAwsccSecurityhubInsightFiltersSample</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.value"></a>

```typescript
public readonly value: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSampleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccSecurityhubInsightFiltersSample;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccSecurityhubInsight.DataAwsccSecurityhubInsightFiltersSample">DataAwsccSecurityhubInsightFiltersSample</a>

---



