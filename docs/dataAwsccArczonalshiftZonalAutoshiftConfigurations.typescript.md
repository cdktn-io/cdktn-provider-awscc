# `dataAwsccArczonalshiftZonalAutoshiftConfigurations` Submodule <a name="`dataAwsccArczonalshiftZonalAutoshiftConfigurations` Submodule" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccArczonalshiftZonalAutoshiftConfigurations <a name="DataAwsccArczonalshiftZonalAutoshiftConfigurations" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/arczonalshift_zonal_autoshift_configurations | awscc_arczonalshift_zonal_autoshift_configurations}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

new dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations(scope: Construct, id: string, config?: DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig">DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig">DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccArczonalshiftZonalAutoshiftConfigurations resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isConstruct"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformElement"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformDataSource"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccArczonalshiftZonalAutoshiftConfigurations resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccArczonalshiftZonalAutoshiftConfigurations to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccArczonalshiftZonalAutoshiftConfigurations that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/arczonalshift_zonal_autoshift_configurations#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccArczonalshiftZonalAutoshiftConfigurations to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.ids">ids</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `ids`<sup>Required</sup> <a name="ids" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.ids"></a>

```typescript
public readonly ids: string[];
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurations.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig <a name="DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.Initializer"></a>

```typescript
import { dataAwsccArczonalshiftZonalAutoshiftConfigurations } from '@cdktn/provider-awscc'

const dataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig: dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccArczonalshiftZonalAutoshiftConfigurations.DataAwsccArczonalshiftZonalAutoshiftConfigurationsConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---



