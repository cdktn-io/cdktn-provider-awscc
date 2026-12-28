# `dataAwsccCredentialbrokerCredentialProviderPool` Submodule <a name="`dataAwsccCredentialbrokerCredentialProviderPool` Submodule" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCredentialbrokerCredentialProviderPool <a name="DataAwsccCredentialbrokerCredentialProviderPool" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool | awscc_credentialbroker_credential_provider_pool}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool(scope: Construct, id: string, config: DataAwsccCredentialbrokerCredentialProviderPoolConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig">DataAwsccCredentialbrokerCredentialProviderPoolConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig">DataAwsccCredentialbrokerCredentialProviderPoolConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPool resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccCredentialbrokerCredentialProviderPool to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccCredentialbrokerCredentialProviderPool that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCredentialbrokerCredentialProviderPool to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn">credentialProviderPoolArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier">credentialProviderPoolIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.encryptionConfiguration">encryptionConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn">identityCenterApplicationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterConfiguration">identityCenterConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList">DataAwsccCredentialbrokerCredentialProviderPoolTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `credentialProviderPoolArn`<sup>Required</sup> <a name="credentialProviderPoolArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolArn"></a>

```typescript
public readonly credentialProviderPoolArn: string;
```

- *Type:* string

---

##### `credentialProviderPoolIdentifier`<sup>Required</sup> <a name="credentialProviderPoolIdentifier" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.credentialProviderPoolIdentifier"></a>

```typescript
public readonly credentialProviderPoolIdentifier: string;
```

- *Type:* string

---

##### `encryptionConfiguration`<sup>Required</sup> <a name="encryptionConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.encryptionConfiguration"></a>

```typescript
public readonly encryptionConfiguration: DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference</a>

---

##### `identityCenterApplicationArn`<sup>Required</sup> <a name="identityCenterApplicationArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterApplicationArn"></a>

```typescript
public readonly identityCenterApplicationArn: string;
```

- *Type:* string

---

##### `identityCenterConfiguration`<sup>Required</sup> <a name="identityCenterConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.identityCenterConfiguration"></a>

```typescript
public readonly identityCenterConfiguration: DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tags"></a>

```typescript
public readonly tags: DataAwsccCredentialbrokerCredentialProviderPoolTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList">DataAwsccCredentialbrokerCredentialProviderPoolTagsList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPool.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCredentialbrokerCredentialProviderPoolConfig <a name="DataAwsccCredentialbrokerCredentialProviderPoolConfig" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const dataAwsccCredentialbrokerCredentialProviderPoolConfig: dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pool#id | DataAwsccCredentialbrokerCredentialProviderPool#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const dataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration: dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration = { ... }
```


### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const dataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged: dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged = { ... }
```


### DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration <a name="DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const dataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration: dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration = { ... }
```


### DataAwsccCredentialbrokerCredentialProviderPoolTags <a name="DataAwsccCredentialbrokerCredentialProviderPoolTags" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

const dataAwsccCredentialbrokerCredentialProviderPoolTags: dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier">kmsKeyIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `kmsKeyIdentifier`<sup>Required</sup> <a name="kmsKeyIdentifier" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.kmsKeyIdentifier"></a>

```typescript
public readonly kmsKeyIdentifier: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManaged</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged">customerManaged</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged">serviceManaged</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `customerManaged`<sup>Required</sup> <a name="customerManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.customerManaged"></a>

```typescript
public readonly customerManaged: DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationCustomerManagedOutputReference</a>

---

##### `serviceManaged`<sup>Required</sup> <a name="serviceManaged" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.serviceManaged"></a>

```typescript
public readonly serviceManaged: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolEncryptionConfiguration</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn">idcInstanceArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `idcInstanceArn`<sup>Required</sup> <a name="idcInstanceArn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.idcInstanceArn"></a>

```typescript
public readonly idcInstanceArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration">DataAwsccCredentialbrokerCredentialProviderPoolIdentityCenterConfiguration</a>

---


### DataAwsccCredentialbrokerCredentialProviderPoolTagsList <a name="DataAwsccCredentialbrokerCredentialProviderPoolTagsList" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get"></a>

```typescript
public get(index: number): DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference <a name="DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer"></a>

```typescript
import { dataAwsccCredentialbrokerCredentialProviderPool } from '@cdktn/provider-awscc'

new dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags">DataAwsccCredentialbrokerCredentialProviderPoolTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccCredentialbrokerCredentialProviderPoolTags;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPool.DataAwsccCredentialbrokerCredentialProviderPoolTags">DataAwsccCredentialbrokerCredentialProviderPoolTags</a>

---



