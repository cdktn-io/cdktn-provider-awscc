# `dataAwsccElasticloadbalancingproxyCertificateAssociation` Submodule <a name="`dataAwsccElasticloadbalancingproxyCertificateAssociation` Submodule" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccElasticloadbalancingproxyCertificateAssociation <a name="DataAwsccElasticloadbalancingproxyCertificateAssociation" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_certificate_association | awscc_elasticloadbalancingproxy_certificate_association}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation(scope: Construct, id: string, config: DataAwsccElasticloadbalancingproxyCertificateAssociationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig">DataAwsccElasticloadbalancingproxyCertificateAssociationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig">DataAwsccElasticloadbalancingproxyCertificateAssociationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyCertificateAssociation resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isConstruct"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformElement"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformDataSource"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyCertificateAssociation resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccElasticloadbalancingproxyCertificateAssociation to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccElasticloadbalancingproxyCertificateAssociation that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_certificate_association#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccElasticloadbalancingproxyCertificateAssociation to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.certificateArn">certificateArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.certificateId">certificateId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyArn">proxyArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyId">proxyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyName">proxyName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `certificateArn`<sup>Required</sup> <a name="certificateArn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.certificateArn"></a>

```typescript
public readonly certificateArn: string;
```

- *Type:* string

---

##### `certificateId`<sup>Required</sup> <a name="certificateId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.certificateId"></a>

```typescript
public readonly certificateId: string;
```

- *Type:* string

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `proxyArn`<sup>Required</sup> <a name="proxyArn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyArn"></a>

```typescript
public readonly proxyArn: string;
```

- *Type:* string

---

##### `proxyId`<sup>Required</sup> <a name="proxyId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyId"></a>

```typescript
public readonly proxyId: string;
```

- *Type:* string

---

##### `proxyName`<sup>Required</sup> <a name="proxyName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.proxyName"></a>

```typescript
public readonly proxyName: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociation.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccElasticloadbalancingproxyCertificateAssociationConfig <a name="DataAwsccElasticloadbalancingproxyCertificateAssociationConfig" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyCertificateAssociation } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyCertificateAssociationConfig: dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyCertificateAssociation.DataAwsccElasticloadbalancingproxyCertificateAssociationConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_certificate_association#id | DataAwsccElasticloadbalancingproxyCertificateAssociation#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



