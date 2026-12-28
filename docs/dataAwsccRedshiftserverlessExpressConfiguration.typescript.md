# `dataAwsccRedshiftserverlessExpressConfiguration` Submodule <a name="`dataAwsccRedshiftserverlessExpressConfiguration` Submodule" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccRedshiftserverlessExpressConfiguration <a name="DataAwsccRedshiftserverlessExpressConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration | awscc_redshiftserverless_express_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration(scope: Construct, id: string, config: DataAwsccRedshiftserverlessExpressConfigurationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig">DataAwsccRedshiftserverlessExpressConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig">DataAwsccRedshiftserverlessExpressConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccRedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccRedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccRedshiftserverlessExpressConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccRedshiftserverlessExpressConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccRedshiftserverlessExpressConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.configParameters">configParameters</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList">DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dbName">dbName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.endpoint">endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference">DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.maxCapacity">maxCapacity</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupArn">workgroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupName">workgroupName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `configParameters`<sup>Required</sup> <a name="configParameters" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.configParameters"></a>

```typescript
public readonly configParameters: DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList">DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList</a>

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.endpoint"></a>

```typescript
public readonly endpoint: DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference">DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference</a>

---

##### `loggingConfiguration`<sup>Required</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.loggingConfiguration"></a>

```typescript
public readonly loggingConfiguration: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a>

---

##### `maxCapacity`<sup>Required</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.maxCapacity"></a>

```typescript
public readonly maxCapacity: number;
```

- *Type:* number

---

##### `workgroupArn`<sup>Required</sup> <a name="workgroupArn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupArn"></a>

```typescript
public readonly workgroupArn: string;
```

- *Type:* string

---

##### `workgroupName`<sup>Required</sup> <a name="workgroupName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.workgroupName"></a>

```typescript
public readonly workgroupName: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfiguration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccRedshiftserverlessExpressConfigurationConfig <a name="DataAwsccRedshiftserverlessExpressConfigurationConfig" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const dataAwsccRedshiftserverlessExpressConfigurationConfig: dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/redshiftserverless_express_configuration#id | DataAwsccRedshiftserverlessExpressConfiguration#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccRedshiftserverlessExpressConfigurationConfigParameters <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParameters" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const dataAwsccRedshiftserverlessExpressConfigurationConfigParameters: dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters = { ... }
```


### DataAwsccRedshiftserverlessExpressConfigurationEndpoint <a name="DataAwsccRedshiftserverlessExpressConfigurationEndpoint" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const dataAwsccRedshiftserverlessExpressConfigurationEndpoint: dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint = { ... }
```


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const dataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration: dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration = { ... }
```


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

const dataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus: dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get"></a>

```typescript
public get(index: number): DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey">parameterKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue">parameterValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters">DataAwsccRedshiftserverlessExpressConfigurationConfigParameters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `parameterKey`<sup>Required</sup> <a name="parameterKey" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey"></a>

```typescript
public readonly parameterKey: string;
```

- *Type:* string

---

##### `parameterValue`<sup>Required</sup> <a name="parameterValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue"></a>

```typescript
public readonly parameterValue: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccRedshiftserverlessExpressConfigurationConfigParameters;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationConfigParameters">DataAwsccRedshiftserverlessExpressConfigurationConfigParameters</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.address">address</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.port">port</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint">DataAwsccRedshiftserverlessExpressConfigurationEndpoint</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `address`<sup>Required</sup> <a name="address" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.address"></a>

```typescript
public readonly address: string;
```

- *Type:* string

---

##### `port`<sup>Required</sup> <a name="port" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.port"></a>

```typescript
public readonly port: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccRedshiftserverlessExpressConfigurationEndpoint;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationEndpoint">DataAwsccRedshiftserverlessExpressConfigurationEndpoint</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType">logDestinationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports">logExports</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction">s3TableAction</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity">s3TableGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId">s3TableKmsKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames">s3TableNames</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus">s3TablePublishStatus</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logDestinationType`<sup>Required</sup> <a name="logDestinationType" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType"></a>

```typescript
public readonly logDestinationType: string;
```

- *Type:* string

---

##### `logExports`<sup>Required</sup> <a name="logExports" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports"></a>

```typescript
public readonly logExports: string[];
```

- *Type:* string[]

---

##### `s3TableAction`<sup>Required</sup> <a name="s3TableAction" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction"></a>

```typescript
public readonly s3TableAction: string;
```

- *Type:* string

---

##### `s3TableGranularity`<sup>Required</sup> <a name="s3TableGranularity" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity"></a>

```typescript
public readonly s3TableGranularity: string;
```

- *Type:* string

---

##### `s3TableKmsKeyId`<sup>Required</sup> <a name="s3TableKmsKeyId" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId"></a>

```typescript
public readonly s3TableKmsKeyId: string;
```

- *Type:* string

---

##### `s3TableNames`<sup>Required</sup> <a name="s3TableNames" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames"></a>

```typescript
public readonly s3TableNames: string[];
```

- *Type:* string[]

---

##### `s3TablePublishStatus`<sup>Required</sup> <a name="s3TablePublishStatus" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus"></a>

```typescript
public readonly s3TablePublishStatus: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---


### DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference <a name="DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer"></a>

```typescript
import { dataAwsccRedshiftserverlessExpressConfiguration } from '@cdktn/provider-awscc'

new dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll">enabledAll</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes">lastIngestionTimes</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace">s3TableNamespace</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables">s3Tables</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabledAll`<sup>Required</sup> <a name="enabledAll" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll"></a>

```typescript
public readonly enabledAll: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `lastIngestionTimes`<sup>Required</sup> <a name="lastIngestionTimes" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes"></a>

```typescript
public readonly lastIngestionTimes: StringMap;
```

- *Type:* cdktn.StringMap

---

##### `s3TableNamespace`<sup>Required</sup> <a name="s3TableNamespace" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace"></a>

```typescript
public readonly s3TableNamespace: string;
```

- *Type:* string

---

##### `s3Tables`<sup>Required</sup> <a name="s3Tables" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables"></a>

```typescript
public readonly s3Tables: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccRedshiftserverlessExpressConfiguration.DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">DataAwsccRedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a>

---



