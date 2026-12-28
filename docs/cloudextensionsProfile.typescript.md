# `cloudextensionsProfile` Submodule <a name="`cloudextensionsProfile` Submodule" id="@cdktn/provider-awscc.cloudextensionsProfile"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudextensionsProfile <a name="CloudextensionsProfile" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile | awscc_cloudextensions_profile}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfile(scope: Construct, id: string, config: CloudextensionsProfileConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig">CloudextensionsProfileConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig">CloudextensionsProfileConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putExtensionDefaults">putExtensionDefaults</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetExtensionDefaults">resetExtensionDefaults</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putExtensionDefaults` <a name="putExtensionDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putExtensionDefaults"></a>

```typescript
public putExtensionDefaults(value: CloudextensionsProfileExtensionDefaults): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putExtensionDefaults.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putTags"></a>

```typescript
public putTags(value: IResolvable | CloudextensionsProfileTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]

---

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetExtensionDefaults` <a name="resetExtensionDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetExtensionDefaults"></a>

```typescript
public resetExtensionDefaults(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CloudextensionsProfile resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isConstruct"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

cloudextensionsProfile.CloudextensionsProfile.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformElement"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

cloudextensionsProfile.CloudextensionsProfile.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformResource"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

cloudextensionsProfile.CloudextensionsProfile.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a CloudextensionsProfile resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CloudextensionsProfile to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CloudextensionsProfile that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CloudextensionsProfile to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.entryCount">entryCount</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.extensionDefaults">extensionDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference">CloudextensionsProfileExtensionDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.profileId">profileId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList">CloudextensionsProfileTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.descriptionInput">descriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.extensionDefaultsInput">extensionDefaultsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `entryCount`<sup>Required</sup> <a name="entryCount" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.entryCount"></a>

```typescript
public readonly entryCount: number;
```

- *Type:* number

---

##### `extensionDefaults`<sup>Required</sup> <a name="extensionDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.extensionDefaults"></a>

```typescript
public readonly extensionDefaults: CloudextensionsProfileExtensionDefaultsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference">CloudextensionsProfileExtensionDefaultsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tags"></a>

```typescript
public readonly tags: CloudextensionsProfileTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList">CloudextensionsProfileTagsList</a>

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: string;
```

- *Type:* string

---

##### `extensionDefaultsInput`<sup>Optional</sup> <a name="extensionDefaultsInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.extensionDefaultsInput"></a>

```typescript
public readonly extensionDefaultsInput: IResolvable | CloudextensionsProfileExtensionDefaults;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | CloudextensionsProfileTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfile.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsProfileConfig <a name="CloudextensionsProfileConfig" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileConfig: cloudextensionsProfile.CloudextensionsProfileConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.name">name</a></code> | <code>string</code> | The profile name, unique in the account and Region. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.description">description</a></code> | <code>string</code> | A human-readable description of the profile's purpose or target environment. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.extensionDefaults">extensionDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a></code> | Defaults for the entries in this profile. An entry inherits each default it does not set. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]</code> | Tags to assign to the profile. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The profile name, unique in the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#name | CloudextensionsProfile#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A human-readable description of the profile's purpose or target environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#description | CloudextensionsProfile#description}

---

##### `extensionDefaults`<sup>Optional</sup> <a name="extensionDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.extensionDefaults"></a>

```typescript
public readonly extensionDefaults: CloudextensionsProfileExtensionDefaults;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a>

Defaults for the entries in this profile. An entry inherits each default it does not set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#extension_defaults | CloudextensionsProfile#extension_defaults}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | CloudextensionsProfileTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]

Tags to assign to the profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#tags | CloudextensionsProfile#tags}

---

### CloudextensionsProfileExtensionDefaults <a name="CloudextensionsProfileExtensionDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaults: cloudextensionsProfile.CloudextensionsProfileExtensionDefaults = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults.property.executionRole">executionRole</a></code> | <code>string</code> | The IAM role an extension assumes when calling AWS services. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | Defaults for the interfaces of the profile's entries, by interface type. |

---

##### `executionRole`<sup>Optional</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults.property.executionRole"></a>

```typescript
public readonly executionRole: string;
```

- *Type:* string

The IAM role an extension assumes when calling AWS services.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#execution_role | CloudextensionsProfile#execution_role}

---

##### `interfaceDefaults`<sup>Optional</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults.property.interfaceDefaults"></a>

```typescript
public readonly interfaceDefaults: CloudextensionsProfileExtensionDefaultsInterfaceDefaults;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

Defaults for the interfaces of the profile's entries, by interface type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#interface_defaults | CloudextensionsProfile#interface_defaults}

---

### CloudextensionsProfileExtensionDefaultsInterfaceDefaults <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaultsInterfaceDefaults: cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | Defaults for HTTP interfaces. |

---

##### `http`<sup>Optional</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults.property.http"></a>

```typescript
public readonly http: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

Defaults for HTTP interfaces.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#http | CloudextensionsProfile#http}

---

### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp: cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | How clients authenticate to HTTP interfaces. When omitted, clients sign with the runtime's AWS credentials (RuntimeCredentials). |

---

##### `authentication`<sup>Optional</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.property.authentication"></a>

```typescript
public readonly authentication: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

How clients authenticate to HTTP interfaces. When omitted, clients sign with the runtime's AWS credentials (RuntimeCredentials).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#authentication | CloudextensionsProfile#authentication}

---

### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication: cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | Clients sign their requests with SigV4 using a key the service issues for the interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.none">none</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether clients may interact with the extension interface without authenticating. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.runtimeCredentials">runtimeCredentials</a></code> | <code>string</code> | Clients sign their requests with SigV4 using the AWS credentials the runtime holds. |

---

##### `extensionKey`<sup>Optional</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.extensionKey"></a>

```typescript
public readonly extensionKey: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#extension_key | CloudextensionsProfile#extension_key}

---

##### `none`<sup>Optional</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.none"></a>

```typescript
public readonly none: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#none | CloudextensionsProfile#none}

---

##### `runtimeCredentials`<sup>Optional</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.property.runtimeCredentials"></a>

```typescript
public readonly runtimeCredentials: string;
```

- *Type:* string

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#runtime_credentials | CloudextensionsProfile#runtime_credentials}

---

### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey: cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | The secret key, supplied inline or by reference to a Secrets Manager secret. |

---

##### `secretKey`<sup>Optional</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.property.secretKey"></a>

```typescript
public readonly secretKey: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#secret_key | CloudextensionsProfile#secret_key}

---

### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey: cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.property.literal">literal</a></code> | <code>string</code> | The secret key value supplied inline. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.property.reference">reference</a></code> | <code>string</code> | The ARN of a Secrets Manager secret holding the secret key. |

---

##### `literal`<sup>Optional</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.property.literal"></a>

```typescript
public readonly literal: string;
```

- *Type:* string

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#literal | CloudextensionsProfile#literal}

---

##### `reference`<sup>Optional</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.property.reference"></a>

```typescript
public readonly reference: string;
```

- *Type:* string

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#reference | CloudextensionsProfile#reference}

---

### CloudextensionsProfileTags <a name="CloudextensionsProfileTags" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

const cloudextensionsProfileTags: cloudextensionsProfile.CloudextensionsProfileTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags.property.key">key</a></code> | <code>string</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags.property.value">value</a></code> | <code>string</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#key | CloudextensionsProfile#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile#value | CloudextensionsProfile#value}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.putSecretKey">putSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resetSecretKey">resetSecretKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSecretKey` <a name="putSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.putSecretKey"></a>

```typescript
public putSecretKey(value: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---

##### `resetSecretKey` <a name="resetSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resetSecretKey"></a>

```typescript
public resetSecretKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput">secretKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```typescript
public readonly accessKeyId: string;
```

- *Type:* string

---

##### `secretKey`<sup>Required</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```typescript
public readonly secretKey: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `secretKeyInput`<sup>Optional</sup> <a name="secretKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput"></a>

```typescript
public readonly secretKeyInput: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral">resetLiteral</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference">resetReference</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLiteral` <a name="resetLiteral" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral"></a>

```typescript
public resetLiteral(): void
```

##### `resetReference` <a name="resetReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference"></a>

```typescript
public resetReference(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput">literalInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput">referenceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `literalInput`<sup>Optional</sup> <a name="literalInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput"></a>

```typescript
public readonly literalInput: string;
```

- *Type:* string

---

##### `referenceInput`<sup>Optional</sup> <a name="referenceInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput"></a>

```typescript
public readonly referenceInput: string;
```

- *Type:* string

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```typescript
public readonly literal: string;
```

- *Type:* string

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```typescript
public readonly reference: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---


### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.putExtensionKey">putExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetExtensionKey">resetExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetNone">resetNone</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetRuntimeCredentials">resetRuntimeCredentials</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExtensionKey` <a name="putExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.putExtensionKey"></a>

```typescript
public putExtensionKey(value: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.putExtensionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---

##### `resetExtensionKey` <a name="resetExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetExtensionKey"></a>

```typescript
public resetExtensionKey(): void
```

##### `resetNone` <a name="resetNone" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetNone"></a>

```typescript
public resetNone(): void
```

##### `resetRuntimeCredentials` <a name="resetRuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resetRuntimeCredentials"></a>

```typescript
public resetRuntimeCredentials(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKeyInput">extensionKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.noneInput">noneInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentialsInput">runtimeCredentialsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```typescript
public readonly extensionKey: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `extensionKeyInput`<sup>Optional</sup> <a name="extensionKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKeyInput"></a>

```typescript
public readonly extensionKeyInput: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---

##### `noneInput`<sup>Optional</sup> <a name="noneInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.noneInput"></a>

```typescript
public readonly noneInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `runtimeCredentialsInput`<sup>Optional</sup> <a name="runtimeCredentialsInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentialsInput"></a>

```typescript
public readonly runtimeCredentialsInput: string;
```

- *Type:* string

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```typescript
public readonly none: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```typescript
public readonly runtimeCredentials: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---


### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resetAuthentication">resetAuthentication</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.putAuthentication"></a>

```typescript
public putAuthentication(value: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---

##### `resetAuthentication` <a name="resetAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resetAuthentication"></a>

```typescript
public resetAuthentication(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```typescript
public readonly authentication: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---


### CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference <a name="CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.putHttp">putHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resetHttp">resetHttp</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putHttp` <a name="putHttp" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.putHttp"></a>

```typescript
public putHttp(value: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.putHttp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---

##### `resetHttp` <a name="resetHttp" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resetHttp"></a>

```typescript
public resetHttp(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.httpInput">httpInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http"></a>

```typescript
public readonly http: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a>

---

##### `httpInput`<sup>Optional</sup> <a name="httpInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.httpInput"></a>

```typescript
public readonly httpInput: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaults;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---


### CloudextensionsProfileExtensionDefaultsOutputReference <a name="CloudextensionsProfileExtensionDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.putInterfaceDefaults">putInterfaceDefaults</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resetExecutionRole">resetExecutionRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resetInterfaceDefaults">resetInterfaceDefaults</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putInterfaceDefaults` <a name="putInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.putInterfaceDefaults"></a>

```typescript
public putInterfaceDefaults(value: CloudextensionsProfileExtensionDefaultsInterfaceDefaults): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.putInterfaceDefaults.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---

##### `resetExecutionRole` <a name="resetExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resetExecutionRole"></a>

```typescript
public resetExecutionRole(): void
```

##### `resetInterfaceDefaults` <a name="resetInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.resetInterfaceDefaults"></a>

```typescript
public resetInterfaceDefaults(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.executionRoleInput">executionRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaultsInput">interfaceDefaultsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole">executionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `interfaceDefaults`<sup>Required</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults"></a>

```typescript
public readonly interfaceDefaults: CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">CloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a>

---

##### `executionRoleInput`<sup>Optional</sup> <a name="executionRoleInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.executionRoleInput"></a>

```typescript
public readonly executionRoleInput: string;
```

- *Type:* string

---

##### `interfaceDefaultsInput`<sup>Optional</sup> <a name="interfaceDefaultsInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaultsInput"></a>

```typescript
public readonly interfaceDefaultsInput: IResolvable | CloudextensionsProfileExtensionDefaultsInterfaceDefaults;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsInterfaceDefaults">CloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole"></a>

```typescript
public readonly executionRole: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileExtensionDefaults;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileExtensionDefaults">CloudextensionsProfileExtensionDefaults</a>

---


### CloudextensionsProfileTagsList <a name="CloudextensionsProfileTagsList" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.get"></a>

```typescript
public get(index: number): CloudextensionsProfileTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>[]

---


### CloudextensionsProfileTagsOutputReference <a name="CloudextensionsProfileTagsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfile } from '@cdktn/provider-awscc'

new cloudextensionsProfile.CloudextensionsProfileTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfile.CloudextensionsProfileTags">CloudextensionsProfileTags</a>

---



