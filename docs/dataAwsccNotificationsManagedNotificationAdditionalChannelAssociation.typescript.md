# `dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation` Submodule <a name="`dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation` Submodule" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation <a name="DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/notifications_managed_notification_additional_channel_association | awscc_notifications_managed_notification_additional_channel_association}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

new dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation(scope: Construct, id: string, config: DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig">DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig">DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isConstruct"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformElement"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformDataSource"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/notifications_managed_notification_additional_channel_association#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.channelArn">channelArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.isSensitiveEventsSubscribed">isSensitiveEventsSubscribed</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.managedNotificationConfigurationArn">managedNotificationConfigurationArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `channelArn`<sup>Required</sup> <a name="channelArn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.channelArn"></a>

```typescript
public readonly channelArn: string;
```

- *Type:* string

---

##### `isSensitiveEventsSubscribed`<sup>Required</sup> <a name="isSensitiveEventsSubscribed" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.isSensitiveEventsSubscribed"></a>

```typescript
public readonly isSensitiveEventsSubscribed: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `managedNotificationConfigurationArn`<sup>Required</sup> <a name="managedNotificationConfigurationArn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.managedNotificationConfigurationArn"></a>

```typescript
public readonly managedNotificationConfigurationArn: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig <a name="DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.Initializer"></a>

```typescript
import { dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation } from '@cdktn/provider-awscc'

const dataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig: dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccNotificationsManagedNotificationAdditionalChannelAssociation.DataAwsccNotificationsManagedNotificationAdditionalChannelAssociationConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/notifications_managed_notification_additional_channel_association#id | DataAwsccNotificationsManagedNotificationAdditionalChannelAssociation#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



