# `resourceexplorer2DefaultViewAssociation` Submodule <a name="`resourceexplorer2DefaultViewAssociation` Submodule" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Resourceexplorer2DefaultViewAssociation <a name="Resourceexplorer2DefaultViewAssociation" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/resourceexplorer2_default_view_association | awscc_resourceexplorer2_default_view_association}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

new resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation(scope: Construct, id: string, config: Resourceexplorer2DefaultViewAssociationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig">Resourceexplorer2DefaultViewAssociationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig">Resourceexplorer2DefaultViewAssociationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Resourceexplorer2DefaultViewAssociation resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isConstruct"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformElement"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformResource"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a Resourceexplorer2DefaultViewAssociation resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Resourceexplorer2DefaultViewAssociation to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Resourceexplorer2DefaultViewAssociation that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/resourceexplorer2_default_view_association#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Resourceexplorer2DefaultViewAssociation to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.associatedAwsPrincipal">associatedAwsPrincipal</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.viewArnInput">viewArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.viewArn">viewArn</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `associatedAwsPrincipal`<sup>Required</sup> <a name="associatedAwsPrincipal" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.associatedAwsPrincipal"></a>

```typescript
public readonly associatedAwsPrincipal: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `viewArnInput`<sup>Optional</sup> <a name="viewArnInput" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.viewArnInput"></a>

```typescript
public readonly viewArnInput: string;
```

- *Type:* string

---

##### `viewArn`<sup>Required</sup> <a name="viewArn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.viewArn"></a>

```typescript
public readonly viewArn: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociation.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Resourceexplorer2DefaultViewAssociationConfig <a name="Resourceexplorer2DefaultViewAssociationConfig" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.Initializer"></a>

```typescript
import { resourceexplorer2DefaultViewAssociation } from '@cdktn/provider-awscc'

const resourceexplorer2DefaultViewAssociationConfig: resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.viewArn">viewArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/resourceexplorer2_default_view_association#view_arn \| Resourceexplorer2DefaultViewAssociation#view_arn}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `viewArn`<sup>Required</sup> <a name="viewArn" id="@cdktn/provider-awscc.resourceexplorer2DefaultViewAssociation.Resourceexplorer2DefaultViewAssociationConfig.property.viewArn"></a>

```typescript
public readonly viewArn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/resourceexplorer2_default_view_association#view_arn | Resourceexplorer2DefaultViewAssociation#view_arn}.

---



