# `dataAwsccElasticloadbalancingproxyProxy` Submodule <a name="`dataAwsccElasticloadbalancingproxyProxy` Submodule" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccElasticloadbalancingproxyProxy <a name="DataAwsccElasticloadbalancingproxyProxy" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy(scope: Construct, id: string, config: DataAwsccElasticloadbalancingproxyProxyConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig">DataAwsccElasticloadbalancingproxyProxyConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig">DataAwsccElasticloadbalancingproxyProxyConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataAwsccElasticloadbalancingproxyProxy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataAwsccElasticloadbalancingproxyProxy to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataAwsccElasticloadbalancingproxyProxy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccElasticloadbalancingproxyProxy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.attributes">attributes</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList">DataAwsccElasticloadbalancingproxyProxyAttributesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.availabilityZones">availabilityZones</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList">DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationArchive">configurationArchive</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationFile">configurationFile</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationMetadata">configurationMetadata</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.customerKmsKeyArn">customerKmsKeyArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dnsName">dnsName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.ipAddressingConfiguration">ipAddressingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.proxyVersion">proxyVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.roleArn">roleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.securityGroups">securityGroups</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.subnets">subnets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList">DataAwsccElasticloadbalancingproxyProxyTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.vpcId">vpcId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.id">id</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `attributes`<sup>Required</sup> <a name="attributes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.attributes"></a>

```typescript
public readonly attributes: DataAwsccElasticloadbalancingproxyProxyAttributesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList">DataAwsccElasticloadbalancingproxyProxyAttributesList</a>

---

##### `availabilityZones`<sup>Required</sup> <a name="availabilityZones" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.availabilityZones"></a>

```typescript
public readonly availabilityZones: DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList">DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList</a>

---

##### `configurationArchive`<sup>Required</sup> <a name="configurationArchive" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationArchive"></a>

```typescript
public readonly configurationArchive: DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference</a>

---

##### `configurationFile`<sup>Required</sup> <a name="configurationFile" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationFile"></a>

```typescript
public readonly configurationFile: DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference</a>

---

##### `configurationMetadata`<sup>Required</sup> <a name="configurationMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.configurationMetadata"></a>

```typescript
public readonly configurationMetadata: DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `customerKmsKeyArn`<sup>Required</sup> <a name="customerKmsKeyArn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.customerKmsKeyArn"></a>

```typescript
public readonly customerKmsKeyArn: string;
```

- *Type:* string

---

##### `dnsName`<sup>Required</sup> <a name="dnsName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.dnsName"></a>

```typescript
public readonly dnsName: string;
```

- *Type:* string

---

##### `ipAddressingConfiguration`<sup>Required</sup> <a name="ipAddressingConfiguration" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.ipAddressingConfiguration"></a>

```typescript
public readonly ipAddressingConfiguration: DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `proxyVersion`<sup>Required</sup> <a name="proxyVersion" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.proxyVersion"></a>

```typescript
public readonly proxyVersion: string;
```

- *Type:* string

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.roleArn"></a>

```typescript
public readonly roleArn: string;
```

- *Type:* string

---

##### `securityGroups`<sup>Required</sup> <a name="securityGroups" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.securityGroups"></a>

```typescript
public readonly securityGroups: string[];
```

- *Type:* string[]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `subnets`<sup>Required</sup> <a name="subnets" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.subnets"></a>

```typescript
public readonly subnets: string[];
```

- *Type:* string[]

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tags"></a>

```typescript
public readonly tags: DataAwsccElasticloadbalancingproxyProxyTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList">DataAwsccElasticloadbalancingproxyProxyTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `vpcId`<sup>Required</sup> <a name="vpcId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.vpcId"></a>

```typescript
public readonly vpcId: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxy.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccElasticloadbalancingproxyProxyAttributes <a name="DataAwsccElasticloadbalancingproxyProxyAttributes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyAttributes: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZones <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZones" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyAvailabilityZones: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyConfig <a name="DataAwsccElasticloadbalancingproxyProxyConfig" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyConfig: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.id">id</a></code> | <code>string</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/elasticloadbalancingproxy_proxy#id DataAwsccElasticloadbalancingproxyProxy#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccElasticloadbalancingproxyProxyConfigurationArchive <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationArchive" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyConfigurationArchive: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyConfigurationFile <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationFile" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyConfigurationFile: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyConfigurationMetadata: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration <a name="DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration = { ... }
```


### DataAwsccElasticloadbalancingproxyProxyTags <a name="DataAwsccElasticloadbalancingproxyProxyTags" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

const dataAwsccElasticloadbalancingproxyProxyTags: dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccElasticloadbalancingproxyProxyAttributesList <a name="DataAwsccElasticloadbalancingproxyProxyAttributesList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get"></a>

```typescript
public get(index: number): DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes">DataAwsccElasticloadbalancingproxyProxyAttributes</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyAttributes;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAttributes">DataAwsccElasticloadbalancingproxyProxyAttributes</a>

---


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get"></a>

```typescript
public get(index: number): DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId">subnetId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId">zoneId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName">zoneName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones">DataAwsccElasticloadbalancingproxyProxyAvailabilityZones</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `subnetId`<sup>Required</sup> <a name="subnetId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.subnetId"></a>

```typescript
public readonly subnetId: string;
```

- *Type:* string

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneId"></a>

```typescript
public readonly zoneId: string;
```

- *Type:* string

---

##### `zoneName`<sup>Required</sup> <a name="zoneName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.zoneName"></a>

```typescript
public readonly zoneName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZonesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyAvailabilityZones;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyAvailabilityZones">DataAwsccElasticloadbalancingproxyProxyAvailabilityZones</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes">configurationBytes</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive">DataAwsccElasticloadbalancingproxyProxyConfigurationArchive</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `configurationBytes`<sup>Required</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.configurationBytes"></a>

```typescript
public readonly configurationBytes: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchiveOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyConfigurationArchive;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationArchive">DataAwsccElasticloadbalancingproxyProxyConfigurationArchive</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes">configurationBytes</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile">DataAwsccElasticloadbalancingproxyProxyConfigurationFile</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `configurationBytes`<sup>Required</sup> <a name="configurationBytes" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.configurationBytes"></a>

```typescript
public readonly configurationBytes: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFileOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyConfigurationFile;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationFile">DataAwsccElasticloadbalancingproxyProxyConfigurationFile</a>

---


### DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash">configArchiveHash</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt">configArchiveLastUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash">configFileHash</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt">configFileLastUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `configArchiveHash`<sup>Required</sup> <a name="configArchiveHash" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveHash"></a>

```typescript
public readonly configArchiveHash: string;
```

- *Type:* string

---

##### `configArchiveLastUpdatedAt`<sup>Required</sup> <a name="configArchiveLastUpdatedAt" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configArchiveLastUpdatedAt"></a>

```typescript
public readonly configArchiveLastUpdatedAt: string;
```

- *Type:* string

---

##### `configFileHash`<sup>Required</sup> <a name="configFileHash" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileHash"></a>

```typescript
public readonly configFileHash: string;
```

- *Type:* string

---

##### `configFileLastUpdatedAt`<sup>Required</sup> <a name="configFileLastUpdatedAt" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.configFileLastUpdatedAt"></a>

```typescript
public readonly configFileLastUpdatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadataOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata">DataAwsccElasticloadbalancingproxyProxyConfigurationMetadata</a>

---


### DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability">ipv4Addressability</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability">ipv6Addressability</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `ipv4Addressability`<sup>Required</sup> <a name="ipv4Addressability" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv4Addressability"></a>

```typescript
public readonly ipv4Addressability: string;
```

- *Type:* string

---

##### `ipv6Addressability`<sup>Required</sup> <a name="ipv6Addressability" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.ipv6Addressability"></a>

```typescript
public readonly ipv6Addressability: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration">DataAwsccElasticloadbalancingproxyProxyIpAddressingConfiguration</a>

---


### DataAwsccElasticloadbalancingproxyProxyTagsList <a name="DataAwsccElasticloadbalancingproxyProxyTagsList" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get"></a>

```typescript
public get(index: number): DataAwsccElasticloadbalancingproxyProxyTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataAwsccElasticloadbalancingproxyProxyTagsOutputReference <a name="DataAwsccElasticloadbalancingproxyProxyTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer"></a>

```typescript
import { dataAwsccElasticloadbalancingproxyProxy } from '@cdktn/provider-awscc'

new dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags">DataAwsccElasticloadbalancingproxyProxyTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataAwsccElasticloadbalancingproxyProxyTags;
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccElasticloadbalancingproxyProxy.DataAwsccElasticloadbalancingproxyProxyTags">DataAwsccElasticloadbalancingproxyProxyTags</a>

---



