# `securityhubInsight` Submodule <a name="`securityhubInsight` Submodule" id="@cdktn/provider-awscc.securityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityhubInsight <a name="SecurityhubInsight" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight | awscc_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsight(scope: Construct, id: string, config: SecurityhubInsightConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig">SecurityhubInsightConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters">putFilters</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putFilters` <a name="putFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters"></a>

```typescript
public putFilters(value: SecurityhubInsightFilters): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.putFilters.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

securityhubInsight.SecurityhubInsight.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

securityhubInsight.SecurityhubInsight.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

securityhubInsight.SecurityhubInsight.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

securityhubInsight.SecurityhubInsight.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityhubInsight to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the SecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn">insightArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput">filtersInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput">groupByAttributeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute">groupByAttribute</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filters"></a>

```typescript
public readonly filters: SecurityhubInsightFiltersOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `insightArn`<sup>Required</sup> <a name="insightArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.insightArn"></a>

```typescript
public readonly insightArn: string;
```

- *Type:* string

---

##### `filtersInput`<sup>Optional</sup> <a name="filtersInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.filtersInput"></a>

```typescript
public readonly filtersInput: IResolvable | SecurityhubInsightFilters;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

##### `groupByAttributeInput`<sup>Optional</sup> <a name="groupByAttributeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput"></a>

```typescript
public readonly groupByAttributeInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.groupByAttribute"></a>

```typescript
public readonly groupByAttribute: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsight.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityhubInsightConfig <a name="SecurityhubInsightConfig" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightConfig: securityhubInsight.SecurityhubInsightConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | One or more attributes used to filter the findings included in the insight. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute">groupByAttribute</a></code> | <code>string</code> | The grouping attribute for the insight's findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name">name</a></code> | <code>string</code> | The name of a Security Hub insight. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.filters"></a>

```typescript
public readonly filters: SecurityhubInsightFilters;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

One or more attributes used to filter the findings included in the insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `groupByAttribute`<sup>Required</sup> <a name="groupByAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute"></a>

```typescript
public readonly groupByAttribute: string;
```

- *Type:* string

The grouping attribute for the insight's findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of a Security Hub insight.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}

---

### SecurityhubInsightFilters <a name="SecurityhubInsightFilters" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFilters: securityhubInsight.SecurityhubInsightFilters = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId">awsAccountId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]</code> | The AWS account ID in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName">awsAccountName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]</code> | The name of the AWS account in which a finding is generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName">companyName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]</code> | The name of the findings provider (company) that owns the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId">complianceAssociatedStandardsId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]</code> | The unique identifier of a standard in which a control is enabled. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId">complianceSecurityControlId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]</code> | The unique identifier of a control across standards. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName">complianceSecurityControlParametersName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]</code> | The name of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue">complianceSecurityControlParametersValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]</code> | The current value of a security control parameter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus">complianceStatus</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]</code> | Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence">confidence</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | A finding's confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt">createdAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality">criticality</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]</code> | The level of importance assigned to the resources associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description">description</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]</code> | A finding's description. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence">findingProviderFieldsConfidence</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]</code> | The finding provider value for the finding confidence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality">findingProviderFieldsCriticality</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]</code> | The finding provider value for the level of importance assigned to the resources associated with the findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId">findingProviderFieldsRelatedFindingsId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]</code> | The finding identifier of a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn">findingProviderFieldsRelatedFindingsProductArn</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]</code> | The ARN of the solution that generated a related finding that is identified by the finding provider. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel">findingProviderFieldsSeverityLabel</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]</code> | The finding provider value for the severity label. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal">findingProviderFieldsSeverityOriginal</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]</code> | The finding provider's original value for the severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes">findingProviderFieldsTypes</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]</code> | One or more finding types that the finding provider assigned to the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt">firstObservedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId">generatorId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]</code> | The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id">id</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | The security findings provider-specific identifier for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword">keyword</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | A keyword for a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt">lastObservedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName">malwareName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]</code> | The name of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath">malwarePath</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]</code> | The filesystem path of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState">malwareState</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]</code> | The state of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType">malwareType</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]</code> | The type of the malware that was observed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain">networkDestinationDomain</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]</code> | The destination domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4">networkDestinationIpV4</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]</code> | The destination IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6">networkDestinationIpV6</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]</code> | The destination IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort">networkDestinationPort</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]</code> | The destination port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection">networkDirection</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]</code> | Indicates the direction of network traffic associated with a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol">networkProtocol</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]</code> | The protocol of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain">networkSourceDomain</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]</code> | The source domain of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4">networkSourceIpV4</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | The source IPv4 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6">networkSourceIpV6</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]</code> | The source IPv6 address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac">networkSourceMac</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]</code> | The source media access control (MAC) address of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort">networkSourcePort</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]</code> | The source port of network-related information about a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText">noteText</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]</code> | The text of a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt">noteUpdatedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]</code> | The timestamp of when the note was updated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy">noteUpdatedBy</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]</code> | The principal that created a note. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt">processLaunchedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]</code> | A timestamp that identifies when the process was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName">processName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]</code> | The name of the process. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid">processParentPid</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]</code> | The parent process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath">processPath</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]</code> | The path to the process executable. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid">processPid</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]</code> | The process ID. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt">processTerminatedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]</code> | A timestamp that identifies when the process was terminated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn">productArn</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]</code> | The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields">productFields</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]</code> | A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName">productName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]</code> | The name of the solution (product) that generates findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText">recommendationText</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]</code> | The recommendation of what to do about the issue described in a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState">recordState</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]</code> | The updated record state for the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region">region</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]</code> | The Region from which the finding was generated. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId">relatedFindingsId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]</code> | The solution-generated identifier for a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn">relatedFindingsProductArn</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]</code> | The ARN of the solution that generated a related finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn">resourceApplicationArn</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]</code> | The ARN of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName">resourceApplicationName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]</code> | The name of the application that is related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn">resourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]</code> | The IAM profile ARN of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId">resourceAwsEc2InstanceImageId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]</code> | The Amazon Machine Image (AMI) ID of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses">resourceAwsEc2InstanceIpV4Addresses</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]</code> | The IPv4 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses">resourceAwsEc2InstanceIpV6Addresses</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]</code> | The IPv6 addresses associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName">resourceAwsEc2InstanceKeyName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]</code> | The key name associated with the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt">resourceAwsEc2InstanceLaunchedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]</code> | The date and time the instance was launched. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId">resourceAwsEc2InstanceSubnetId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]</code> | The identifier of the subnet that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType">resourceAwsEc2InstanceType</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]</code> | The instance type of the instance. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId">resourceAwsEc2InstanceVpcId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]</code> | The identifier of the VPC that the instance was launched in. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt">resourceAwsIamAccessKeyCreatedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]</code> | The creation date/time of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName">resourceAwsIamAccessKeyPrincipalName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]</code> | The name of the principal that is associated with an IAM access key. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus">resourceAwsIamAccessKeyStatus</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]</code> | The status of the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName">resourceAwsIamAccessKeyUserName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]</code> | The user associated with the IAM access key related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName">resourceAwsIamUserUserName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]</code> | The name of an IAM user. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId">resourceAwsS3BucketOwnerId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]</code> | The canonical user ID of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName">resourceAwsS3BucketOwnerName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]</code> | The display name of the owner of the S3 bucket. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId">resourceContainerImageId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]</code> | The identifier of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName">resourceContainerImageName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]</code> | The name of the image related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt">resourceContainerLaunchedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]</code> | A timestamp that identifies when the container was started. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName">resourceContainerName</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]</code> | The name of the container related to a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther">resourceDetailsOther</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]</code> | The details of a resource that doesn't have a specific subfield for the resource type defined. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId">resourceId</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]</code> | The canonical identifier for the given resource type. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition">resourcePartition</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]</code> | The canonical AWS partition name that the Region is assigned to. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion">resourceRegion</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]</code> | The canonical AWS external Region name where this resource is located. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags">resourceTags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | A list of AWS tags associated with a resource at the time the finding was processed. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType">resourceType</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]</code> | Specifies the type of the resource that details are provided for. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample">sample</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | Indicates whether or not sample findings are included in the filter results. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel">severityLabel</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]</code> | The label of a finding's severity. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized">severityNormalized</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]</code> | The normalized severity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct">severityProduct</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]</code> | The native severity as defined by the security findings provider's solution that generated the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl">sourceUrl</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]</code> | A URL that links to a page about the current finding in the security findings provider's solution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory">threatIntelIndicatorCategory</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]</code> | The category of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt">threatIntelIndicatorLastObservedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]</code> | A timestamp that identifies the last observation of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource">threatIntelIndicatorSource</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]</code> | The source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl">threatIntelIndicatorSourceUrl</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]</code> | The URL for more details from the source of the threat intelligence. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType">threatIntelIndicatorType</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]</code> | The type of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue">threatIntelIndicatorValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]</code> | The value of a threat intelligence indicator. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title">title</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]</code> | A finding's title. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type">type</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]</code> | A finding type in the format of namespace/category/classifier that classifies a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt">updatedAt</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]</code> | An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields">userDefinedFields</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]</code> | A list of name/value string pairs associated with the finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState">verificationState</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]</code> | The veracity of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable">vulnerabilitiesExploitAvailable</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]</code> | Indicates whether a software vulnerability in your environment has a known exploit. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable">vulnerabilitiesFixAvailable</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]</code> | Indicates whether a vulnerability is fixed in a newer version of the affected software packages. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState">workflowState</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]</code> | The workflow state of a finding. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus">workflowStatus</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]</code> | The status of the investigation into a finding. |

---

##### `awsAccountId`<sup>Optional</sup> <a name="awsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId"></a>

```typescript
public readonly awsAccountId: IResolvable | SecurityhubInsightFiltersAwsAccountId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

The AWS account ID in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

##### `awsAccountName`<sup>Optional</sup> <a name="awsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName"></a>

```typescript
public readonly awsAccountName: IResolvable | SecurityhubInsightFiltersAwsAccountName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

The name of the AWS account in which a finding is generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

##### `companyName`<sup>Optional</sup> <a name="companyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.companyName"></a>

```typescript
public readonly companyName: IResolvable | SecurityhubInsightFiltersCompanyName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

The name of the findings provider (company) that owns the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

##### `complianceAssociatedStandardsId`<sup>Optional</sup> <a name="complianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId"></a>

```typescript
public readonly complianceAssociatedStandardsId: IResolvable | SecurityhubInsightFiltersComplianceAssociatedStandardsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

The unique identifier of a standard in which a control is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

##### `complianceSecurityControlId`<sup>Optional</sup> <a name="complianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId"></a>

```typescript
public readonly complianceSecurityControlId: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

The unique identifier of a control across standards.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

##### `complianceSecurityControlParametersName`<sup>Optional</sup> <a name="complianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName"></a>

```typescript
public readonly complianceSecurityControlParametersName: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

The name of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

##### `complianceSecurityControlParametersValue`<sup>Optional</sup> <a name="complianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue"></a>

```typescript
public readonly complianceSecurityControlParametersValue: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersValue[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

The current value of a security control parameter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

##### `complianceStatus`<sup>Optional</sup> <a name="complianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus"></a>

```typescript
public readonly complianceStatus: IResolvable | SecurityhubInsightFiltersComplianceStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

##### `confidence`<sup>Optional</sup> <a name="confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.confidence"></a>

```typescript
public readonly confidence: IResolvable | SecurityhubInsightFiltersConfidence[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

A finding's confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

##### `createdAt`<sup>Optional</sup> <a name="createdAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.createdAt"></a>

```typescript
public readonly createdAt: IResolvable | SecurityhubInsightFiltersCreatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider captured the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

##### `criticality`<sup>Optional</sup> <a name="criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.criticality"></a>

```typescript
public readonly criticality: IResolvable | SecurityhubInsightFiltersCriticality[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

The level of importance assigned to the resources associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.description"></a>

```typescript
public readonly description: IResolvable | SecurityhubInsightFiltersDescription[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

A finding's description.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

##### `findingProviderFieldsConfidence`<sup>Optional</sup> <a name="findingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence"></a>

```typescript
public readonly findingProviderFieldsConfidence: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsConfidence[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

The finding provider value for the finding confidence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

##### `findingProviderFieldsCriticality`<sup>Optional</sup> <a name="findingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality"></a>

```typescript
public readonly findingProviderFieldsCriticality: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsCriticality[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

The finding provider value for the level of importance assigned to the resources associated with the findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

##### `findingProviderFieldsRelatedFindingsId`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsId: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

The finding identifier of a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

##### `findingProviderFieldsRelatedFindingsProductArn`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsProductArn: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

The ARN of the solution that generated a related finding that is identified by the finding provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

##### `findingProviderFieldsSeverityLabel`<sup>Optional</sup> <a name="findingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel"></a>

```typescript
public readonly findingProviderFieldsSeverityLabel: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

The finding provider value for the severity label.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

##### `findingProviderFieldsSeverityOriginal`<sup>Optional</sup> <a name="findingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal"></a>

```typescript
public readonly findingProviderFieldsSeverityOriginal: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

The finding provider's original value for the severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

##### `findingProviderFieldsTypes`<sup>Optional</sup> <a name="findingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes"></a>

```typescript
public readonly findingProviderFieldsTypes: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsTypes[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

One or more finding types that the finding provider assigned to the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

##### `firstObservedAt`<sup>Optional</sup> <a name="firstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt"></a>

```typescript
public readonly firstObservedAt: IResolvable | SecurityhubInsightFiltersFirstObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider first observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

##### `generatorId`<sup>Optional</sup> <a name="generatorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.generatorId"></a>

```typescript
public readonly generatorId: IResolvable | SecurityhubInsightFiltersGeneratorId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

The identifier for the solution-specific component (a discrete unit of logic) that generated a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.id"></a>

```typescript
public readonly id: IResolvable | SecurityhubInsightFiltersId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

The security findings provider-specific identifier for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `keyword`<sup>Optional</sup> <a name="keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.keyword"></a>

```typescript
public readonly keyword: IResolvable | SecurityhubInsightFiltersKeyword[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

A keyword for a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

##### `lastObservedAt`<sup>Optional</sup> <a name="lastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt"></a>

```typescript
public readonly lastObservedAt: IResolvable | SecurityhubInsightFiltersLastObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider most recently observed the potential security issue that a finding captured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

##### `malwareName`<sup>Optional</sup> <a name="malwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareName"></a>

```typescript
public readonly malwareName: IResolvable | SecurityhubInsightFiltersMalwareName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

The name of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

##### `malwarePath`<sup>Optional</sup> <a name="malwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwarePath"></a>

```typescript
public readonly malwarePath: IResolvable | SecurityhubInsightFiltersMalwarePath[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

The filesystem path of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

##### `malwareState`<sup>Optional</sup> <a name="malwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareState"></a>

```typescript
public readonly malwareState: IResolvable | SecurityhubInsightFiltersMalwareState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

The state of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

##### `malwareType`<sup>Optional</sup> <a name="malwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.malwareType"></a>

```typescript
public readonly malwareType: IResolvable | SecurityhubInsightFiltersMalwareType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

The type of the malware that was observed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

##### `networkDestinationDomain`<sup>Optional</sup> <a name="networkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain"></a>

```typescript
public readonly networkDestinationDomain: IResolvable | SecurityhubInsightFiltersNetworkDestinationDomain[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

The destination domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

##### `networkDestinationIpV4`<sup>Optional</sup> <a name="networkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV4"></a>

```typescript
public readonly networkDestinationIpV4: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV4[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

The destination IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v4 | SecurityhubInsight#network_destination_ip_v4}

---

##### `networkDestinationIpV6`<sup>Optional</sup> <a name="networkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpV6"></a>

```typescript
public readonly networkDestinationIpV6: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV6[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

The destination IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_ip_v6 | SecurityhubInsight#network_destination_ip_v6}

---

##### `networkDestinationPort`<sup>Optional</sup> <a name="networkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort"></a>

```typescript
public readonly networkDestinationPort: IResolvable | SecurityhubInsightFiltersNetworkDestinationPort[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

The destination port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

##### `networkDirection`<sup>Optional</sup> <a name="networkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkDirection"></a>

```typescript
public readonly networkDirection: IResolvable | SecurityhubInsightFiltersNetworkDirection[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

Indicates the direction of network traffic associated with a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

##### `networkProtocol`<sup>Optional</sup> <a name="networkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol"></a>

```typescript
public readonly networkProtocol: IResolvable | SecurityhubInsightFiltersNetworkProtocol[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

The protocol of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

##### `networkSourceDomain`<sup>Optional</sup> <a name="networkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain"></a>

```typescript
public readonly networkSourceDomain: IResolvable | SecurityhubInsightFiltersNetworkSourceDomain[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

The source domain of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

##### `networkSourceIpV4`<sup>Optional</sup> <a name="networkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV4"></a>

```typescript
public readonly networkSourceIpV4: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV4[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

The source IPv4 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v4 | SecurityhubInsight#network_source_ip_v4}

---

##### `networkSourceIpV6`<sup>Optional</sup> <a name="networkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpV6"></a>

```typescript
public readonly networkSourceIpV6: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV6[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

The source IPv6 address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_ip_v6 | SecurityhubInsight#network_source_ip_v6}

---

##### `networkSourceMac`<sup>Optional</sup> <a name="networkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac"></a>

```typescript
public readonly networkSourceMac: IResolvable | SecurityhubInsightFiltersNetworkSourceMac[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

The source media access control (MAC) address of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

##### `networkSourcePort`<sup>Optional</sup> <a name="networkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort"></a>

```typescript
public readonly networkSourcePort: IResolvable | SecurityhubInsightFiltersNetworkSourcePort[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

The source port of network-related information about a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

##### `noteText`<sup>Optional</sup> <a name="noteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteText"></a>

```typescript
public readonly noteText: IResolvable | SecurityhubInsightFiltersNoteText[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

The text of a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

##### `noteUpdatedAt`<sup>Optional</sup> <a name="noteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt"></a>

```typescript
public readonly noteUpdatedAt: IResolvable | SecurityhubInsightFiltersNoteUpdatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

The timestamp of when the note was updated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

##### `noteUpdatedBy`<sup>Optional</sup> <a name="noteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy"></a>

```typescript
public readonly noteUpdatedBy: IResolvable | SecurityhubInsightFiltersNoteUpdatedBy[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

The principal that created a note.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

##### `processLaunchedAt`<sup>Optional</sup> <a name="processLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt"></a>

```typescript
public readonly processLaunchedAt: IResolvable | SecurityhubInsightFiltersProcessLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

A timestamp that identifies when the process was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

##### `processName`<sup>Optional</sup> <a name="processName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processName"></a>

```typescript
public readonly processName: IResolvable | SecurityhubInsightFiltersProcessName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

The name of the process.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

##### `processParentPid`<sup>Optional</sup> <a name="processParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processParentPid"></a>

```typescript
public readonly processParentPid: IResolvable | SecurityhubInsightFiltersProcessParentPid[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

The parent process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

##### `processPath`<sup>Optional</sup> <a name="processPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPath"></a>

```typescript
public readonly processPath: IResolvable | SecurityhubInsightFiltersProcessPath[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

The path to the process executable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

##### `processPid`<sup>Optional</sup> <a name="processPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processPid"></a>

```typescript
public readonly processPid: IResolvable | SecurityhubInsightFiltersProcessPid[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

The process ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

##### `processTerminatedAt`<sup>Optional</sup> <a name="processTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt"></a>

```typescript
public readonly processTerminatedAt: IResolvable | SecurityhubInsightFiltersProcessTerminatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

A timestamp that identifies when the process was terminated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

##### `productArn`<sup>Optional</sup> <a name="productArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productArn"></a>

```typescript
public readonly productArn: IResolvable | SecurityhubInsightFiltersProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

##### `productFields`<sup>Optional</sup> <a name="productFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productFields"></a>

```typescript
public readonly productFields: IResolvable | SecurityhubInsightFiltersProductFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

A data type where security findings providers can include additional solution-specific details that aren't part of the defined AwsSecurityFinding format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

##### `productName`<sup>Optional</sup> <a name="productName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.productName"></a>

```typescript
public readonly productName: IResolvable | SecurityhubInsightFiltersProductName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

The name of the solution (product) that generates findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

##### `recommendationText`<sup>Optional</sup> <a name="recommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recommendationText"></a>

```typescript
public readonly recommendationText: IResolvable | SecurityhubInsightFiltersRecommendationText[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

The recommendation of what to do about the issue described in a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

##### `recordState`<sup>Optional</sup> <a name="recordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.recordState"></a>

```typescript
public readonly recordState: IResolvable | SecurityhubInsightFiltersRecordState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

The updated record state for the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.region"></a>

```typescript
public readonly region: IResolvable | SecurityhubInsightFiltersRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

The Region from which the finding was generated.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

##### `relatedFindingsId`<sup>Optional</sup> <a name="relatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId"></a>

```typescript
public readonly relatedFindingsId: IResolvable | SecurityhubInsightFiltersRelatedFindingsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

The solution-generated identifier for a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

##### `relatedFindingsProductArn`<sup>Optional</sup> <a name="relatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn"></a>

```typescript
public readonly relatedFindingsProductArn: IResolvable | SecurityhubInsightFiltersRelatedFindingsProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

The ARN of the solution that generated a related finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

##### `resourceApplicationArn`<sup>Optional</sup> <a name="resourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationArn"></a>

```typescript
public readonly resourceApplicationArn: IResolvable | SecurityhubInsightFiltersResourceApplicationArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

The ARN of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_arn | SecurityhubInsight#resource_application_arn}

---

##### `resourceApplicationName`<sup>Optional</sup> <a name="resourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceApplicationName"></a>

```typescript
public readonly resourceApplicationName: IResolvable | SecurityhubInsightFiltersResourceApplicationName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

The name of the application that is related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_application_name | SecurityhubInsight#resource_application_name}

---

##### `resourceAwsEc2InstanceIamInstanceProfileArn`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```typescript
public readonly resourceAwsEc2InstanceIamInstanceProfileArn: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

The IAM profile ARN of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec_2_instance_iam_instance_profile_arn}

---

##### `resourceAwsEc2InstanceImageId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId"></a>

```typescript
public readonly resourceAwsEc2InstanceImageId: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

The Amazon Machine Image (AMI) ID of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_image_id | SecurityhubInsight#resource_aws_ec_2_instance_image_id}

---

##### `resourceAwsEc2InstanceIpV4Addresses`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV4Addresses: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

The IPv4 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v4_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v4_addresses}

---

##### `resourceAwsEc2InstanceIpV6Addresses`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV6Addresses: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

The IPv6 addresses associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_ip_v6_addresses | SecurityhubInsight#resource_aws_ec_2_instance_ip_v6_addresses}

---

##### `resourceAwsEc2InstanceKeyName`<sup>Optional</sup> <a name="resourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName"></a>

```typescript
public readonly resourceAwsEc2InstanceKeyName: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

The key name associated with the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_key_name | SecurityhubInsight#resource_aws_ec_2_instance_key_name}

---

##### `resourceAwsEc2InstanceLaunchedAt`<sup>Optional</sup> <a name="resourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt"></a>

```typescript
public readonly resourceAwsEc2InstanceLaunchedAt: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

The date and time the instance was launched.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_launched_at | SecurityhubInsight#resource_aws_ec_2_instance_launched_at}

---

##### `resourceAwsEc2InstanceSubnetId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId"></a>

```typescript
public readonly resourceAwsEc2InstanceSubnetId: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

The identifier of the subnet that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_subnet_id | SecurityhubInsight#resource_aws_ec_2_instance_subnet_id}

---

##### `resourceAwsEc2InstanceType`<sup>Optional</sup> <a name="resourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType"></a>

```typescript
public readonly resourceAwsEc2InstanceType: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

The instance type of the instance.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_type | SecurityhubInsight#resource_aws_ec_2_instance_type}

---

##### `resourceAwsEc2InstanceVpcId`<sup>Optional</sup> <a name="resourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId"></a>

```typescript
public readonly resourceAwsEc2InstanceVpcId: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

The identifier of the VPC that the instance was launched in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_ec_2_instance_vpc_id | SecurityhubInsight#resource_aws_ec_2_instance_vpc_id}

---

##### `resourceAwsIamAccessKeyCreatedAt`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt"></a>

```typescript
public readonly resourceAwsIamAccessKeyCreatedAt: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

The creation date/time of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

##### `resourceAwsIamAccessKeyPrincipalName`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyPrincipalName"></a>

```typescript
public readonly resourceAwsIamAccessKeyPrincipalName: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

The name of the principal that is associated with an IAM access key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_principal_name | SecurityhubInsight#resource_aws_iam_access_key_principal_name}

---

##### `resourceAwsIamAccessKeyStatus`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus"></a>

```typescript
public readonly resourceAwsIamAccessKeyStatus: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

The status of the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

##### `resourceAwsIamAccessKeyUserName`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName"></a>

```typescript
public readonly resourceAwsIamAccessKeyUserName: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

The user associated with the IAM access key related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

##### `resourceAwsIamUserUserName`<sup>Optional</sup> <a name="resourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamUserUserName"></a>

```typescript
public readonly resourceAwsIamUserUserName: IResolvable | SecurityhubInsightFiltersResourceAwsIamUserUserName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

The name of an IAM user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_iam_user_user_name | SecurityhubInsight#resource_aws_iam_user_user_name}

---

##### `resourceAwsS3BucketOwnerId`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId"></a>

```typescript
public readonly resourceAwsS3BucketOwnerId: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

The canonical user ID of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

##### `resourceAwsS3BucketOwnerName`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName"></a>

```typescript
public readonly resourceAwsS3BucketOwnerName: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

The display name of the owner of the S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

##### `resourceContainerImageId`<sup>Optional</sup> <a name="resourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId"></a>

```typescript
public readonly resourceContainerImageId: IResolvable | SecurityhubInsightFiltersResourceContainerImageId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

The identifier of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

##### `resourceContainerImageName`<sup>Optional</sup> <a name="resourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName"></a>

```typescript
public readonly resourceContainerImageName: IResolvable | SecurityhubInsightFiltersResourceContainerImageName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

The name of the image related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

##### `resourceContainerLaunchedAt`<sup>Optional</sup> <a name="resourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt"></a>

```typescript
public readonly resourceContainerLaunchedAt: IResolvable | SecurityhubInsightFiltersResourceContainerLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

A timestamp that identifies when the container was started.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

##### `resourceContainerName`<sup>Optional</sup> <a name="resourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName"></a>

```typescript
public readonly resourceContainerName: IResolvable | SecurityhubInsightFiltersResourceContainerName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

The name of the container related to a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

##### `resourceDetailsOther`<sup>Optional</sup> <a name="resourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther"></a>

```typescript
public readonly resourceDetailsOther: IResolvable | SecurityhubInsightFiltersResourceDetailsOther[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

The details of a resource that doesn't have a specific subfield for the resource type defined.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

##### `resourceId`<sup>Optional</sup> <a name="resourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceId"></a>

```typescript
public readonly resourceId: IResolvable | SecurityhubInsightFiltersResourceId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

The canonical identifier for the given resource type.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

##### `resourcePartition`<sup>Optional</sup> <a name="resourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition"></a>

```typescript
public readonly resourcePartition: IResolvable | SecurityhubInsightFiltersResourcePartition[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

The canonical AWS partition name that the Region is assigned to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

##### `resourceRegion`<sup>Optional</sup> <a name="resourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion"></a>

```typescript
public readonly resourceRegion: IResolvable | SecurityhubInsightFiltersResourceRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

The canonical AWS external Region name where this resource is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

##### `resourceTags`<sup>Optional</sup> <a name="resourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceTags"></a>

```typescript
public readonly resourceTags: IResolvable | SecurityhubInsightFiltersResourceTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

A list of AWS tags associated with a resource at the time the finding was processed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

##### `resourceType`<sup>Optional</sup> <a name="resourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.resourceType"></a>

```typescript
public readonly resourceType: IResolvable | SecurityhubInsightFiltersResourceType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

Specifies the type of the resource that details are provided for.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

##### `sample`<sup>Optional</sup> <a name="sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sample"></a>

```typescript
public readonly sample: IResolvable | SecurityhubInsightFiltersSample[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

Indicates whether or not sample findings are included in the filter results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#sample | SecurityhubInsight#sample}

---

##### `severityLabel`<sup>Optional</sup> <a name="severityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityLabel"></a>

```typescript
public readonly severityLabel: IResolvable | SecurityhubInsightFiltersSeverityLabel[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

The label of a finding's severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

##### `severityNormalized`<sup>Optional</sup> <a name="severityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityNormalized"></a>

```typescript
public readonly severityNormalized: IResolvable | SecurityhubInsightFiltersSeverityNormalized[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

The normalized severity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_normalized | SecurityhubInsight#severity_normalized}

---

##### `severityProduct`<sup>Optional</sup> <a name="severityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.severityProduct"></a>

```typescript
public readonly severityProduct: IResolvable | SecurityhubInsightFiltersSeverityProduct[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

The native severity as defined by the security findings provider's solution that generated the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#severity_product | SecurityhubInsight#severity_product}

---

##### `sourceUrl`<sup>Optional</sup> <a name="sourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl"></a>

```typescript
public readonly sourceUrl: IResolvable | SecurityhubInsightFiltersSourceUrl[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

A URL that links to a page about the current finding in the security findings provider's solution.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

##### `threatIntelIndicatorCategory`<sup>Optional</sup> <a name="threatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory"></a>

```typescript
public readonly threatIntelIndicatorCategory: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorCategory[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

The category of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

##### `threatIntelIndicatorLastObservedAt`<sup>Optional</sup> <a name="threatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt"></a>

```typescript
public readonly threatIntelIndicatorLastObservedAt: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

A timestamp that identifies the last observation of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

##### `threatIntelIndicatorSource`<sup>Optional</sup> <a name="threatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource"></a>

```typescript
public readonly threatIntelIndicatorSource: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSource[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

The source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

##### `threatIntelIndicatorSourceUrl`<sup>Optional</sup> <a name="threatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl"></a>

```typescript
public readonly threatIntelIndicatorSourceUrl: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

The URL for more details from the source of the threat intelligence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

##### `threatIntelIndicatorType`<sup>Optional</sup> <a name="threatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType"></a>

```typescript
public readonly threatIntelIndicatorType: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

The type of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

##### `threatIntelIndicatorValue`<sup>Optional</sup> <a name="threatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue"></a>

```typescript
public readonly threatIntelIndicatorValue: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorValue[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

The value of a threat intelligence indicator.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.title"></a>

```typescript
public readonly title: IResolvable | SecurityhubInsightFiltersTitle[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

A finding's title.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.type"></a>

```typescript
public readonly type: IResolvable | SecurityhubInsightFiltersType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

A finding type in the format of namespace/category/classifier that classifies a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

##### `updatedAt`<sup>Optional</sup> <a name="updatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.updatedAt"></a>

```typescript
public readonly updatedAt: IResolvable | SecurityhubInsightFiltersUpdatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

An ISO8601-formatted timestamp that indicates when the security findings provider last updated the finding record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

##### `userDefinedFields`<sup>Optional</sup> <a name="userDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.userDefinedFields"></a>

```typescript
public readonly userDefinedFields: IResolvable | SecurityhubInsightFiltersUserDefinedFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

A list of name/value string pairs associated with the finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#user_defined_fields | SecurityhubInsight#user_defined_fields}

---

##### `verificationState`<sup>Optional</sup> <a name="verificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.verificationState"></a>

```typescript
public readonly verificationState: IResolvable | SecurityhubInsightFiltersVerificationState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

The veracity of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

##### `vulnerabilitiesExploitAvailable`<sup>Optional</sup> <a name="vulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesExploitAvailable"></a>

```typescript
public readonly vulnerabilitiesExploitAvailable: IResolvable | SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

Indicates whether a software vulnerability in your environment has a known exploit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_exploit_available | SecurityhubInsight#vulnerabilities_exploit_available}

---

##### `vulnerabilitiesFixAvailable`<sup>Optional</sup> <a name="vulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.vulnerabilitiesFixAvailable"></a>

```typescript
public readonly vulnerabilitiesFixAvailable: IResolvable | SecurityhubInsightFiltersVulnerabilitiesFixAvailable[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

Indicates whether a vulnerability is fixed in a newer version of the affected software packages.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#vulnerabilities_fix_available | SecurityhubInsight#vulnerabilities_fix_available}

---

##### `workflowState`<sup>Optional</sup> <a name="workflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowState"></a>

```typescript
public readonly workflowState: IResolvable | SecurityhubInsightFiltersWorkflowState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

The workflow state of a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_state | SecurityhubInsight#workflow_state}

---

##### `workflowStatus`<sup>Optional</sup> <a name="workflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus"></a>

```typescript
public readonly workflowStatus: IResolvable | SecurityhubInsightFiltersWorkflowStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

The status of the investigation into a finding.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

### SecurityhubInsightFiltersAwsAccountId <a name="SecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersAwsAccountId: securityhubInsight.SecurityhubInsightFiltersAwsAccountId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersAwsAccountName <a name="SecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersAwsAccountName: securityhubInsight.SecurityhubInsightFiltersAwsAccountName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCompanyName <a name="SecurityhubInsightFiltersCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersCompanyName: securityhubInsight.SecurityhubInsightFiltersCompanyName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="SecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersComplianceAssociatedStandardsId: securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlId <a name="SecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersComplianceSecurityControlId: securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersComplianceSecurityControlParametersName: securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersComplianceSecurityControlParametersValue: securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersComplianceStatus <a name="SecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersComplianceStatus: securityhubInsight.SecurityhubInsightFiltersComplianceStatus = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersConfidence <a name="SecurityhubInsightFiltersConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersConfidence: securityhubInsight.SecurityhubInsightFiltersConfidence = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersCreatedAt <a name="SecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersCreatedAt: securityhubInsight.SecurityhubInsightFiltersCreatedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersCreatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersCreatedAtDateRange <a name="SecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersCreatedAtDateRange: securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersCriticality <a name="SecurityhubInsightFiltersCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersCriticality: securityhubInsight.SecurityhubInsightFiltersCriticality = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersDescription <a name="SecurityhubInsightFiltersDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersDescription: securityhubInsight.SecurityhubInsightFiltersDescription = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="SecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsConfidence: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="SecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsCriticality: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsRelatedFindingsId: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsSeverityLabel: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsSeverityOriginal: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFindingProviderFieldsTypes <a name="SecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFindingProviderFieldsTypes: securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersFirstObservedAt <a name="SecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFirstObservedAt: securityhubInsight.SecurityhubInsightFiltersFirstObservedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersFirstObservedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersFirstObservedAtDateRange <a name="SecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersFirstObservedAtDateRange: securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersGeneratorId <a name="SecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersGeneratorId: securityhubInsight.SecurityhubInsightFiltersGeneratorId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersId <a name="SecurityhubInsightFiltersId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersId: securityhubInsight.SecurityhubInsightFiltersId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersKeyword <a name="SecurityhubInsightFiltersKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersKeyword: securityhubInsight.SecurityhubInsightFiltersKeyword = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value">value</a></code> | <code>string</code> | A value for the keyword. |

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

A value for the keyword.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersLastObservedAt <a name="SecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersLastObservedAt: securityhubInsight.SecurityhubInsightFiltersLastObservedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersLastObservedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersLastObservedAtDateRange <a name="SecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersLastObservedAtDateRange: securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareName <a name="SecurityhubInsightFiltersMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersMalwareName: securityhubInsight.SecurityhubInsightFiltersMalwareName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwarePath <a name="SecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersMalwarePath: securityhubInsight.SecurityhubInsightFiltersMalwarePath = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareState <a name="SecurityhubInsightFiltersMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersMalwareState: securityhubInsight.SecurityhubInsightFiltersMalwareState = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersMalwareType <a name="SecurityhubInsightFiltersMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersMalwareType: securityhubInsight.SecurityhubInsightFiltersMalwareType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationDomain <a name="SecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkDestinationDomain: securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkDestinationIpV4 <a name="SecurityhubInsightFiltersNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkDestinationIpV4: securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationIpV6 <a name="SecurityhubInsightFiltersNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkDestinationIpV6: securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkDestinationPort <a name="SecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkDestinationPort: securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNetworkDirection <a name="SecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkDirection: securityhubInsight.SecurityhubInsightFiltersNetworkDirection = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkProtocol <a name="SecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkProtocol: securityhubInsight.SecurityhubInsightFiltersNetworkProtocol = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceDomain <a name="SecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkSourceDomain: securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourceIpV4 <a name="SecurityhubInsightFiltersNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkSourceIpV4: securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceIpV6 <a name="SecurityhubInsightFiltersNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkSourceIpV6: securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersNetworkSourceMac <a name="SecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkSourceMac: securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNetworkSourcePort <a name="SecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNetworkSourcePort: securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersNoteText <a name="SecurityhubInsightFiltersNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNoteText: securityhubInsight.SecurityhubInsightFiltersNoteText = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedAt <a name="SecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNoteUpdatedAt: securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersNoteUpdatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="SecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNoteUpdatedAtDateRange: securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersNoteUpdatedBy <a name="SecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersNoteUpdatedBy: securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessLaunchedAt <a name="SecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessLaunchedAt: securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersProcessLaunchedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="SecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessLaunchedAtDateRange: securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessName <a name="SecurityhubInsightFiltersProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessName: securityhubInsight.SecurityhubInsightFiltersProcessName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessParentPid <a name="SecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessParentPid: securityhubInsight.SecurityhubInsightFiltersProcessParentPid = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessPath <a name="SecurityhubInsightFiltersProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessPath: securityhubInsight.SecurityhubInsightFiltersProcessPath = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProcessPid <a name="SecurityhubInsightFiltersProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessPid: securityhubInsight.SecurityhubInsightFiltersProcessPid = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersProcessTerminatedAt <a name="SecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessTerminatedAt: securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersProcessTerminatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="SecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProcessTerminatedAtDateRange: securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductArn <a name="SecurityhubInsightFiltersProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProductArn: securityhubInsight.SecurityhubInsightFiltersProductArn = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductFields <a name="SecurityhubInsightFiltersProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProductFields: securityhubInsight.SecurityhubInsightFiltersProductFields = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key">key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersProductName <a name="SecurityhubInsightFiltersProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersProductName: securityhubInsight.SecurityhubInsightFiltersProductName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecommendationText <a name="SecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersRecommendationText: securityhubInsight.SecurityhubInsightFiltersRecommendationText = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRecordState <a name="SecurityhubInsightFiltersRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersRecordState: securityhubInsight.SecurityhubInsightFiltersRecordState = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRegion <a name="SecurityhubInsightFiltersRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersRegion: securityhubInsight.SecurityhubInsightFiltersRegion = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsId <a name="SecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersRelatedFindingsId: securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersRelatedFindingsProductArn <a name="SecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersRelatedFindingsProductArn: securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationArn <a name="SecurityhubInsightFiltersResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceApplicationArn: securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceApplicationName <a name="SecurityhubInsightFiltersResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceApplicationName: securityhubInsight.SecurityhubInsightFiltersResourceApplicationName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceImageId: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr">cidr</a></code> | <code>string</code> | A finding's CIDR value. |

---

##### `cidr`<sup>Optional</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

A finding's CIDR value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceKeyName: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceSubnetId: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceType: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsEc2InstanceVpcId: securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamAccessKeyStatus: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamAccessKeyUserName: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsIamUserUserName <a name="SecurityhubInsightFiltersResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsIamUserUserName: securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsS3BucketOwnerId: securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceAwsS3BucketOwnerName: securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageId <a name="SecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceContainerImageId: securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerImageName <a name="SecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceContainerImageName: securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAt <a name="SecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceContainerLaunchedAt: securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceContainerLaunchedAtDateRange: securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceContainerName <a name="SecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceContainerName: securityhubInsight.SecurityhubInsightFiltersResourceContainerName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceDetailsOther <a name="SecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceDetailsOther: securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key">key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceId <a name="SecurityhubInsightFiltersResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceId: securityhubInsight.SecurityhubInsightFiltersResourceId = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourcePartition <a name="SecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourcePartition: securityhubInsight.SecurityhubInsightFiltersResourcePartition = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceRegion <a name="SecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceRegion: securityhubInsight.SecurityhubInsightFiltersResourceRegion = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceTags <a name="SecurityhubInsightFiltersResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceTags: securityhubInsight.SecurityhubInsightFiltersResourceTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key">key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersResourceType <a name="SecurityhubInsightFiltersResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersResourceType: securityhubInsight.SecurityhubInsightFiltersResourceType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSample <a name="SecurityhubInsightFiltersSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersSample: securityhubInsight.SecurityhubInsightFiltersSample = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value">value</a></code> | <code>boolean \| cdktn.IResolvable</code> | The value of the boolean. |

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample.property.value"></a>

```typescript
public readonly value: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

The value of the boolean.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityLabel <a name="SecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersSeverityLabel: securityhubInsight.SecurityhubInsightFiltersSeverityLabel = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersSeverityNormalized <a name="SecurityhubInsightFiltersSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersSeverityNormalized: securityhubInsight.SecurityhubInsightFiltersSeverityNormalized = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSeverityProduct <a name="SecurityhubInsightFiltersSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersSeverityProduct: securityhubInsight.SecurityhubInsightFiltersSeverityProduct = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq">eq</a></code> | <code>number</code> | The equal-to condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte">gte</a></code> | <code>number</code> | The greater-than-equal condition to be applied to a single field when querying for findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte">lte</a></code> | <code>number</code> | The less-than-equal condition to be applied to a single field when querying for findings. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

The equal-to condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

The greater-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

The less-than-equal condition to be applied to a single field when querying for findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}

---

### SecurityhubInsightFiltersSourceUrl <a name="SecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersSourceUrl: securityhubInsight.SecurityhubInsightFiltersSourceUrl = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="SecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorCategory: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorLastObservedAt: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSource <a name="SecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorSource: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorSourceUrl: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorType <a name="SecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorType: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersThreatIntelIndicatorValue <a name="SecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersThreatIntelIndicatorValue: securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersTitle <a name="SecurityhubInsightFiltersTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersTitle: securityhubInsight.SecurityhubInsightFiltersTitle = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersType <a name="SecurityhubInsightFiltersType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersType: securityhubInsight.SecurityhubInsightFiltersType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUpdatedAt <a name="SecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersUpdatedAt: securityhubInsight.SecurityhubInsightFiltersUpdatedAt = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a></code> | A date range for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end">end</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start">start</a></code> | <code>string</code> | The date and time, in UTC and ISO 8601 format. |

---

##### `dateRange`<sup>Optional</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersUpdatedAtDateRange;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a>

A date range for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

The date and time, in UTC and ISO 8601 format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}

---

### SecurityhubInsightFiltersUpdatedAtDateRange <a name="SecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersUpdatedAtDateRange: securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit">unit</a></code> | <code>string</code> | A date range unit for the date filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value">value</a></code> | <code>number</code> | A date range value for the date filter. |

---

##### `unit`<sup>Optional</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

A date range unit for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

A date range value for the date filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersUserDefinedFields <a name="SecurityhubInsightFiltersUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersUserDefinedFields: securityhubInsight.SecurityhubInsightFiltersUserDefinedFields = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to the key value when filtering Security Hub findings with a map filter. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key">key</a></code> | <code>string</code> | Non-empty string definition. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to the key value when filtering Security Hub findings with a map filter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVerificationState <a name="SecurityhubInsightFiltersVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersVerificationState: securityhubInsight.SecurityhubInsightFiltersVerificationState = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesExploitAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersVulnerabilitiesExploitAvailable: securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersVulnerabilitiesFixAvailable <a name="SecurityhubInsightFiltersVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersVulnerabilitiesFixAvailable: securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowState <a name="SecurityhubInsightFiltersWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersWorkflowState: securityhubInsight.SecurityhubInsightFiltersWorkflowState = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

### SecurityhubInsightFiltersWorkflowStatus <a name="SecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

const securityhubInsightFiltersWorkflowStatus: securityhubInsight.SecurityhubInsightFiltersWorkflowStatus = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison">comparison</a></code> | <code>string</code> | The condition to apply to a string value when filtering Security Hub findings. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value">value</a></code> | <code>string</code> | Non-empty string definition. |

---

##### `comparison`<sup>Optional</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

The condition to apply to a string value when filtering Security Hub findings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Non-empty string definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityhubInsightFiltersConfidenceList <a name="SecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersConfidenceList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersConfidenceOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersConfidence[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---


### SecurityhubInsightFiltersConfidenceOutputReference <a name="SecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq">resetEq</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte">resetGte</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte">resetLte</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEq` <a name="resetEq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq"></a>

```typescript
public resetEq(): void
```

##### `resetGte` <a name="resetGte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte"></a>

```typescript
public resetGte(): void
```

##### `resetLte` <a name="resetLte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte"></a>

```typescript
public resetLte(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput">eqInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput">gteInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput">lteInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq">eq</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte">gte</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte">lte</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `eqInput`<sup>Optional</sup> <a name="eqInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput"></a>

```typescript
public readonly eqInput: number;
```

- *Type:* number

---

##### `gteInput`<sup>Optional</sup> <a name="gteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput"></a>

```typescript
public readonly gteInput: number;
```

- *Type:* number

---

##### `lteInput`<sup>Optional</sup> <a name="lteInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput"></a>

```typescript
public readonly lteInput: number;
```

- *Type:* number

---

##### `eq`<sup>Required</sup> <a name="eq" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```typescript
public readonly eq: number;
```

- *Type:* number

---

##### `gte`<sup>Required</sup> <a name="gte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```typescript
public readonly gte: number;
```

- *Type:* number

---

##### `lte`<sup>Required</sup> <a name="lte" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```typescript
public readonly lte: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersConfidence;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>

---


### SecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="SecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit">resetUnit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetUnit` <a name="resetUnit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetUnit"></a>

```typescript
public resetUnit(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput">unitInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput">valueInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">unit</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">value</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `unitInput`<sup>Optional</sup> <a name="unitInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput"></a>

```typescript
public readonly unitInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: number;
```

- *Type:* number

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```typescript
public readonly unit: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```typescript
public readonly value: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersCreatedAtDateRange;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---


### SecurityhubInsightFiltersCreatedAtList <a name="SecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersCreatedAtList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersCreatedAtOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersCreatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---


### SecurityhubInsightFiltersCreatedAtOutputReference <a name="SecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange">putDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange">resetDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd">resetEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart">resetStart</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDateRange` <a name="putDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange"></a>

```typescript
public putDateRange(value: SecurityhubInsightFiltersCreatedAtDateRange): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `resetDateRange` <a name="resetDateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange"></a>

```typescript
public resetDateRange(): void
```

##### `resetEnd` <a name="resetEnd" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd"></a>

```typescript
public resetEnd(): void
```

##### `resetStart` <a name="resetStart" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart"></a>

```typescript
public resetStart(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">dateRange</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput">dateRangeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput">endInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput">startInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end">end</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start">start</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `dateRange`<sup>Required</sup> <a name="dateRange" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```typescript
public readonly dateRange: SecurityhubInsightFiltersCreatedAtDateRangeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `dateRangeInput`<sup>Optional</sup> <a name="dateRangeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput"></a>

```typescript
public readonly dateRangeInput: IResolvable | SecurityhubInsightFiltersCreatedAtDateRange;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `endInput`<sup>Optional</sup> <a name="endInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput"></a>

```typescript
public readonly endInput: string;
```

- *Type:* string

---

##### `startInput`<sup>Optional</sup> <a name="startInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput"></a>

```typescript
public readonly startInput: string;
```

- *Type:* string

---

##### `end`<sup>Required</sup> <a name="end" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```typescript
public readonly end: string;
```

- *Type:* string

---

##### `start`<sup>Required</sup> <a name="start" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```typescript
public readonly start: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersCreatedAt;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>

---


### SecurityhubInsightFiltersIdList <a name="SecurityhubInsightFiltersIdList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersIdList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersIdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---


### SecurityhubInsightFiltersIdOutputReference <a name="SecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersIdOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison">resetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComparison` <a name="resetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetComparison"></a>

```typescript
public resetComparison(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput">comparisonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison">comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `comparisonInput`<sup>Optional</sup> <a name="comparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput"></a>

```typescript
public readonly comparisonInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersId;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>

---


### SecurityhubInsightFiltersKeywordList <a name="SecurityhubInsightFiltersKeywordList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersKeywordList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersKeywordOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersKeyword[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---


### SecurityhubInsightFiltersKeywordOutputReference <a name="SecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersKeyword;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>

---


### SecurityhubInsightFiltersNetworkSourceIpV4List <a name="SecurityhubInsightFiltersNetworkSourceIpV4List" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersNetworkSourceIpV4OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV4[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---


### SecurityhubInsightFiltersNetworkSourceIpV4OutputReference <a name="SecurityhubInsightFiltersNetworkSourceIpV4OutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr">resetCidr</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCidr` <a name="resetCidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.resetCidr"></a>

```typescript
public resetCidr(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput">cidrInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr">cidr</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cidrInput`<sup>Optional</sup> <a name="cidrInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidrInput"></a>

```typescript
public readonly cidrInput: string;
```

- *Type:* string

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.cidr"></a>

```typescript
public readonly cidr: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4OutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV4;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>

---


### SecurityhubInsightFiltersOutputReference <a name="SecurityhubInsightFiltersOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId">putAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName">putAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName">putCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId">putComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId">putComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName">putComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue">putComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus">putComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence">putConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt">putCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality">putCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription">putDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence">putFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality">putFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId">putFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn">putFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel">putFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal">putFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes">putFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt">putFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId">putGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId">putId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword">putKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt">putLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName">putMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath">putMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState">putMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType">putMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain">putNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4">putNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6">putNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort">putNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection">putNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol">putNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain">putNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4">putNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6">putNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac">putNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort">putNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText">putNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt">putNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy">putNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt">putProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName">putProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid">putProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath">putProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid">putProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt">putProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn">putProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields">putProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName">putProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText">putRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState">putRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion">putRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId">putRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn">putRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn">putResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName">putResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn">putResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId">putResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses">putResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses">putResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName">putResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt">putResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId">putResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType">putResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId">putResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt">putResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName">putResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus">putResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName">putResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName">putResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId">putResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName">putResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId">putResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName">putResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt">putResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName">putResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther">putResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId">putResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition">putResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion">putResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags">putResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType">putResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample">putSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel">putSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized">putSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct">putSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl">putSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory">putThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt">putThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource">putThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl">putThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType">putThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue">putThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle">putTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType">putType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt">putUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields">putUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState">putVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable">putVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable">putVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState">putWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus">putWorkflowStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId">resetAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName">resetAwsAccountName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName">resetCompanyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId">resetComplianceAssociatedStandardsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId">resetComplianceSecurityControlId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName">resetComplianceSecurityControlParametersName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue">resetComplianceSecurityControlParametersValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus">resetComplianceStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence">resetConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt">resetCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality">resetCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence">resetFindingProviderFieldsConfidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality">resetFindingProviderFieldsCriticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId">resetFindingProviderFieldsRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn">resetFindingProviderFieldsRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel">resetFindingProviderFieldsSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal">resetFindingProviderFieldsSeverityOriginal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes">resetFindingProviderFieldsTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt">resetFirstObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId">resetGeneratorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword">resetKeyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt">resetLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName">resetMalwareName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath">resetMalwarePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState">resetMalwareState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType">resetMalwareType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain">resetNetworkDestinationDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4">resetNetworkDestinationIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6">resetNetworkDestinationIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort">resetNetworkDestinationPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection">resetNetworkDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol">resetNetworkProtocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain">resetNetworkSourceDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4">resetNetworkSourceIpV4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6">resetNetworkSourceIpV6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac">resetNetworkSourceMac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort">resetNetworkSourcePort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText">resetNoteText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt">resetNoteUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy">resetNoteUpdatedBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt">resetProcessLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName">resetProcessName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid">resetProcessParentPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath">resetProcessPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid">resetProcessPid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt">resetProcessTerminatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn">resetProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields">resetProductFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName">resetProductName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText">resetRecommendationText</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState">resetRecordState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion">resetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId">resetRelatedFindingsId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn">resetRelatedFindingsProductArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn">resetResourceApplicationArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName">resetResourceApplicationName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn">resetResourceAwsEc2InstanceIamInstanceProfileArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId">resetResourceAwsEc2InstanceImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses">resetResourceAwsEc2InstanceIpV4Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses">resetResourceAwsEc2InstanceIpV6Addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName">resetResourceAwsEc2InstanceKeyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt">resetResourceAwsEc2InstanceLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId">resetResourceAwsEc2InstanceSubnetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType">resetResourceAwsEc2InstanceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId">resetResourceAwsEc2InstanceVpcId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt">resetResourceAwsIamAccessKeyCreatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName">resetResourceAwsIamAccessKeyPrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus">resetResourceAwsIamAccessKeyStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName">resetResourceAwsIamAccessKeyUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName">resetResourceAwsIamUserUserName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId">resetResourceAwsS3BucketOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName">resetResourceAwsS3BucketOwnerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId">resetResourceContainerImageId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName">resetResourceContainerImageName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt">resetResourceContainerLaunchedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName">resetResourceContainerName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther">resetResourceDetailsOther</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId">resetResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition">resetResourcePartition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion">resetResourceRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags">resetResourceTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType">resetResourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample">resetSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel">resetSeverityLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized">resetSeverityNormalized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct">resetSeverityProduct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl">resetSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory">resetThreatIntelIndicatorCategory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt">resetThreatIntelIndicatorLastObservedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource">resetThreatIntelIndicatorSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl">resetThreatIntelIndicatorSourceUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType">resetThreatIntelIndicatorType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue">resetThreatIntelIndicatorValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle">resetTitle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt">resetUpdatedAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields">resetUserDefinedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState">resetVerificationState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable">resetVulnerabilitiesExploitAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable">resetVulnerabilitiesFixAvailable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState">resetWorkflowState</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus">resetWorkflowStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAwsAccountId` <a name="putAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId"></a>

```typescript
public putAwsAccountId(value: IResolvable | SecurityhubInsightFiltersAwsAccountId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

---

##### `putAwsAccountName` <a name="putAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName"></a>

```typescript
public putAwsAccountName(value: IResolvable | SecurityhubInsightFiltersAwsAccountName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

---

##### `putCompanyName` <a name="putCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName"></a>

```typescript
public putCompanyName(value: IResolvable | SecurityhubInsightFiltersCompanyName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

---

##### `putComplianceAssociatedStandardsId` <a name="putComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId"></a>

```typescript
public putComplianceAssociatedStandardsId(value: IResolvable | SecurityhubInsightFiltersComplianceAssociatedStandardsId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

---

##### `putComplianceSecurityControlId` <a name="putComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId"></a>

```typescript
public putComplianceSecurityControlId(value: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

---

##### `putComplianceSecurityControlParametersName` <a name="putComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName"></a>

```typescript
public putComplianceSecurityControlParametersName(value: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

---

##### `putComplianceSecurityControlParametersValue` <a name="putComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue"></a>

```typescript
public putComplianceSecurityControlParametersValue(value: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersValue[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

---

##### `putComplianceStatus` <a name="putComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus"></a>

```typescript
public putComplianceStatus(value: IResolvable | SecurityhubInsightFiltersComplianceStatus[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

---

##### `putConfidence` <a name="putConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence"></a>

```typescript
public putConfidence(value: IResolvable | SecurityhubInsightFiltersConfidence[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---

##### `putCreatedAt` <a name="putCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt"></a>

```typescript
public putCreatedAt(value: IResolvable | SecurityhubInsightFiltersCreatedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---

##### `putCriticality` <a name="putCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality"></a>

```typescript
public putCriticality(value: IResolvable | SecurityhubInsightFiltersCriticality[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

---

##### `putDescription` <a name="putDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription"></a>

```typescript
public putDescription(value: IResolvable | SecurityhubInsightFiltersDescription[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

---

##### `putFindingProviderFieldsConfidence` <a name="putFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence"></a>

```typescript
public putFindingProviderFieldsConfidence(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsConfidence[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

---

##### `putFindingProviderFieldsCriticality` <a name="putFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality"></a>

```typescript
public putFindingProviderFieldsCriticality(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsCriticality[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

---

##### `putFindingProviderFieldsRelatedFindingsId` <a name="putFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId"></a>

```typescript
public putFindingProviderFieldsRelatedFindingsId(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

---

##### `putFindingProviderFieldsRelatedFindingsProductArn` <a name="putFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn"></a>

```typescript
public putFindingProviderFieldsRelatedFindingsProductArn(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

---

##### `putFindingProviderFieldsSeverityLabel` <a name="putFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel"></a>

```typescript
public putFindingProviderFieldsSeverityLabel(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

---

##### `putFindingProviderFieldsSeverityOriginal` <a name="putFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal"></a>

```typescript
public putFindingProviderFieldsSeverityOriginal(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

---

##### `putFindingProviderFieldsTypes` <a name="putFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes"></a>

```typescript
public putFindingProviderFieldsTypes(value: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsTypes[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

---

##### `putFirstObservedAt` <a name="putFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt"></a>

```typescript
public putFirstObservedAt(value: IResolvable | SecurityhubInsightFiltersFirstObservedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

---

##### `putGeneratorId` <a name="putGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId"></a>

```typescript
public putGeneratorId(value: IResolvable | SecurityhubInsightFiltersGeneratorId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

---

##### `putId` <a name="putId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId"></a>

```typescript
public putId(value: IResolvable | SecurityhubInsightFiltersId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---

##### `putKeyword` <a name="putKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword"></a>

```typescript
public putKeyword(value: IResolvable | SecurityhubInsightFiltersKeyword[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---

##### `putLastObservedAt` <a name="putLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt"></a>

```typescript
public putLastObservedAt(value: IResolvable | SecurityhubInsightFiltersLastObservedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

---

##### `putMalwareName` <a name="putMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName"></a>

```typescript
public putMalwareName(value: IResolvable | SecurityhubInsightFiltersMalwareName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

---

##### `putMalwarePath` <a name="putMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath"></a>

```typescript
public putMalwarePath(value: IResolvable | SecurityhubInsightFiltersMalwarePath[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

---

##### `putMalwareState` <a name="putMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState"></a>

```typescript
public putMalwareState(value: IResolvable | SecurityhubInsightFiltersMalwareState[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

---

##### `putMalwareType` <a name="putMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType"></a>

```typescript
public putMalwareType(value: IResolvable | SecurityhubInsightFiltersMalwareType[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

---

##### `putNetworkDestinationDomain` <a name="putNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain"></a>

```typescript
public putNetworkDestinationDomain(value: IResolvable | SecurityhubInsightFiltersNetworkDestinationDomain[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

---

##### `putNetworkDestinationIpV4` <a name="putNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4"></a>

```typescript
public putNetworkDestinationIpV4(value: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV4[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV4.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

---

##### `putNetworkDestinationIpV6` <a name="putNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6"></a>

```typescript
public putNetworkDestinationIpV6(value: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV6[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpV6.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

---

##### `putNetworkDestinationPort` <a name="putNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort"></a>

```typescript
public putNetworkDestinationPort(value: IResolvable | SecurityhubInsightFiltersNetworkDestinationPort[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

---

##### `putNetworkDirection` <a name="putNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection"></a>

```typescript
public putNetworkDirection(value: IResolvable | SecurityhubInsightFiltersNetworkDirection[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

---

##### `putNetworkProtocol` <a name="putNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol"></a>

```typescript
public putNetworkProtocol(value: IResolvable | SecurityhubInsightFiltersNetworkProtocol[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

---

##### `putNetworkSourceDomain` <a name="putNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain"></a>

```typescript
public putNetworkSourceDomain(value: IResolvable | SecurityhubInsightFiltersNetworkSourceDomain[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

---

##### `putNetworkSourceIpV4` <a name="putNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4"></a>

```typescript
public putNetworkSourceIpV4(value: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV4[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV4.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---

##### `putNetworkSourceIpV6` <a name="putNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6"></a>

```typescript
public putNetworkSourceIpV6(value: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV6[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpV6.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

---

##### `putNetworkSourceMac` <a name="putNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac"></a>

```typescript
public putNetworkSourceMac(value: IResolvable | SecurityhubInsightFiltersNetworkSourceMac[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

---

##### `putNetworkSourcePort` <a name="putNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort"></a>

```typescript
public putNetworkSourcePort(value: IResolvable | SecurityhubInsightFiltersNetworkSourcePort[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

---

##### `putNoteText` <a name="putNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText"></a>

```typescript
public putNoteText(value: IResolvable | SecurityhubInsightFiltersNoteText[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

---

##### `putNoteUpdatedAt` <a name="putNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt"></a>

```typescript
public putNoteUpdatedAt(value: IResolvable | SecurityhubInsightFiltersNoteUpdatedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

---

##### `putNoteUpdatedBy` <a name="putNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy"></a>

```typescript
public putNoteUpdatedBy(value: IResolvable | SecurityhubInsightFiltersNoteUpdatedBy[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

---

##### `putProcessLaunchedAt` <a name="putProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt"></a>

```typescript
public putProcessLaunchedAt(value: IResolvable | SecurityhubInsightFiltersProcessLaunchedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

---

##### `putProcessName` <a name="putProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName"></a>

```typescript
public putProcessName(value: IResolvable | SecurityhubInsightFiltersProcessName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

---

##### `putProcessParentPid` <a name="putProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid"></a>

```typescript
public putProcessParentPid(value: IResolvable | SecurityhubInsightFiltersProcessParentPid[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

---

##### `putProcessPath` <a name="putProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath"></a>

```typescript
public putProcessPath(value: IResolvable | SecurityhubInsightFiltersProcessPath[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

---

##### `putProcessPid` <a name="putProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid"></a>

```typescript
public putProcessPid(value: IResolvable | SecurityhubInsightFiltersProcessPid[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

---

##### `putProcessTerminatedAt` <a name="putProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt"></a>

```typescript
public putProcessTerminatedAt(value: IResolvable | SecurityhubInsightFiltersProcessTerminatedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

---

##### `putProductArn` <a name="putProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn"></a>

```typescript
public putProductArn(value: IResolvable | SecurityhubInsightFiltersProductArn[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

---

##### `putProductFields` <a name="putProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields"></a>

```typescript
public putProductFields(value: IResolvable | SecurityhubInsightFiltersProductFields[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

---

##### `putProductName` <a name="putProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName"></a>

```typescript
public putProductName(value: IResolvable | SecurityhubInsightFiltersProductName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

---

##### `putRecommendationText` <a name="putRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText"></a>

```typescript
public putRecommendationText(value: IResolvable | SecurityhubInsightFiltersRecommendationText[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

---

##### `putRecordState` <a name="putRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState"></a>

```typescript
public putRecordState(value: IResolvable | SecurityhubInsightFiltersRecordState[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

---

##### `putRegion` <a name="putRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion"></a>

```typescript
public putRegion(value: IResolvable | SecurityhubInsightFiltersRegion[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRegion.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

---

##### `putRelatedFindingsId` <a name="putRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId"></a>

```typescript
public putRelatedFindingsId(value: IResolvable | SecurityhubInsightFiltersRelatedFindingsId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

---

##### `putRelatedFindingsProductArn` <a name="putRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn"></a>

```typescript
public putRelatedFindingsProductArn(value: IResolvable | SecurityhubInsightFiltersRelatedFindingsProductArn[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

---

##### `putResourceApplicationArn` <a name="putResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn"></a>

```typescript
public putResourceApplicationArn(value: IResolvable | SecurityhubInsightFiltersResourceApplicationArn[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

---

##### `putResourceApplicationName` <a name="putResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName"></a>

```typescript
public putResourceApplicationName(value: IResolvable | SecurityhubInsightFiltersResourceApplicationName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceApplicationName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

---

##### `putResourceAwsEc2InstanceIamInstanceProfileArn` <a name="putResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```typescript
public putResourceAwsEc2InstanceIamInstanceProfileArn(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

---

##### `putResourceAwsEc2InstanceImageId` <a name="putResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId"></a>

```typescript
public putResourceAwsEc2InstanceImageId(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

---

##### `putResourceAwsEc2InstanceIpV4Addresses` <a name="putResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses"></a>

```typescript
public putResourceAwsEc2InstanceIpV4Addresses(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV4Addresses.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

---

##### `putResourceAwsEc2InstanceIpV6Addresses` <a name="putResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses"></a>

```typescript
public putResourceAwsEc2InstanceIpV6Addresses(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpV6Addresses.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

---

##### `putResourceAwsEc2InstanceKeyName` <a name="putResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName"></a>

```typescript
public putResourceAwsEc2InstanceKeyName(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

---

##### `putResourceAwsEc2InstanceLaunchedAt` <a name="putResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt"></a>

```typescript
public putResourceAwsEc2InstanceLaunchedAt(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

---

##### `putResourceAwsEc2InstanceSubnetId` <a name="putResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId"></a>

```typescript
public putResourceAwsEc2InstanceSubnetId(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

---

##### `putResourceAwsEc2InstanceType` <a name="putResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType"></a>

```typescript
public putResourceAwsEc2InstanceType(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceType[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

---

##### `putResourceAwsEc2InstanceVpcId` <a name="putResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId"></a>

```typescript
public putResourceAwsEc2InstanceVpcId(value: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

---

##### `putResourceAwsIamAccessKeyCreatedAt` <a name="putResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt"></a>

```typescript
public putResourceAwsIamAccessKeyCreatedAt(value: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

---

##### `putResourceAwsIamAccessKeyPrincipalName` <a name="putResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName"></a>

```typescript
public putResourceAwsIamAccessKeyPrincipalName(value: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyPrincipalName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

---

##### `putResourceAwsIamAccessKeyStatus` <a name="putResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus"></a>

```typescript
public putResourceAwsIamAccessKeyStatus(value: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

---

##### `putResourceAwsIamAccessKeyUserName` <a name="putResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName"></a>

```typescript
public putResourceAwsIamAccessKeyUserName(value: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

---

##### `putResourceAwsIamUserUserName` <a name="putResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName"></a>

```typescript
public putResourceAwsIamUserUserName(value: IResolvable | SecurityhubInsightFiltersResourceAwsIamUserUserName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamUserUserName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

---

##### `putResourceAwsS3BucketOwnerId` <a name="putResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId"></a>

```typescript
public putResourceAwsS3BucketOwnerId(value: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

---

##### `putResourceAwsS3BucketOwnerName` <a name="putResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName"></a>

```typescript
public putResourceAwsS3BucketOwnerName(value: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

---

##### `putResourceContainerImageId` <a name="putResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId"></a>

```typescript
public putResourceContainerImageId(value: IResolvable | SecurityhubInsightFiltersResourceContainerImageId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

---

##### `putResourceContainerImageName` <a name="putResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName"></a>

```typescript
public putResourceContainerImageName(value: IResolvable | SecurityhubInsightFiltersResourceContainerImageName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

---

##### `putResourceContainerLaunchedAt` <a name="putResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt"></a>

```typescript
public putResourceContainerLaunchedAt(value: IResolvable | SecurityhubInsightFiltersResourceContainerLaunchedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

---

##### `putResourceContainerName` <a name="putResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName"></a>

```typescript
public putResourceContainerName(value: IResolvable | SecurityhubInsightFiltersResourceContainerName[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

---

##### `putResourceDetailsOther` <a name="putResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther"></a>

```typescript
public putResourceDetailsOther(value: IResolvable | SecurityhubInsightFiltersResourceDetailsOther[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

---

##### `putResourceId` <a name="putResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId"></a>

```typescript
public putResourceId(value: IResolvable | SecurityhubInsightFiltersResourceId[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

---

##### `putResourcePartition` <a name="putResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition"></a>

```typescript
public putResourcePartition(value: IResolvable | SecurityhubInsightFiltersResourcePartition[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

---

##### `putResourceRegion` <a name="putResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion"></a>

```typescript
public putResourceRegion(value: IResolvable | SecurityhubInsightFiltersResourceRegion[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

---

##### `putResourceTags` <a name="putResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags"></a>

```typescript
public putResourceTags(value: IResolvable | SecurityhubInsightFiltersResourceTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---

##### `putResourceType` <a name="putResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType"></a>

```typescript
public putResourceType(value: IResolvable | SecurityhubInsightFiltersResourceType[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

---

##### `putSample` <a name="putSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample"></a>

```typescript
public putSample(value: IResolvable | SecurityhubInsightFiltersSample[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSample.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---

##### `putSeverityLabel` <a name="putSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel"></a>

```typescript
public putSeverityLabel(value: IResolvable | SecurityhubInsightFiltersSeverityLabel[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

---

##### `putSeverityNormalized` <a name="putSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized"></a>

```typescript
public putSeverityNormalized(value: IResolvable | SecurityhubInsightFiltersSeverityNormalized[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityNormalized.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

---

##### `putSeverityProduct` <a name="putSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct"></a>

```typescript
public putSeverityProduct(value: IResolvable | SecurityhubInsightFiltersSeverityProduct[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityProduct.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

---

##### `putSourceUrl` <a name="putSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl"></a>

```typescript
public putSourceUrl(value: IResolvable | SecurityhubInsightFiltersSourceUrl[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

---

##### `putThreatIntelIndicatorCategory` <a name="putThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory"></a>

```typescript
public putThreatIntelIndicatorCategory(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorCategory[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

---

##### `putThreatIntelIndicatorLastObservedAt` <a name="putThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt"></a>

```typescript
public putThreatIntelIndicatorLastObservedAt(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

---

##### `putThreatIntelIndicatorSource` <a name="putThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource"></a>

```typescript
public putThreatIntelIndicatorSource(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSource[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

---

##### `putThreatIntelIndicatorSourceUrl` <a name="putThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl"></a>

```typescript
public putThreatIntelIndicatorSourceUrl(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

---

##### `putThreatIntelIndicatorType` <a name="putThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType"></a>

```typescript
public putThreatIntelIndicatorType(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorType[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

---

##### `putThreatIntelIndicatorValue` <a name="putThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue"></a>

```typescript
public putThreatIntelIndicatorValue(value: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorValue[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

---

##### `putTitle` <a name="putTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle"></a>

```typescript
public putTitle(value: IResolvable | SecurityhubInsightFiltersTitle[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

---

##### `putType` <a name="putType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType"></a>

```typescript
public putType(value: IResolvable | SecurityhubInsightFiltersType[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

---

##### `putUpdatedAt` <a name="putUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt"></a>

```typescript
public putUpdatedAt(value: IResolvable | SecurityhubInsightFiltersUpdatedAt[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

---

##### `putUserDefinedFields` <a name="putUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields"></a>

```typescript
public putUserDefinedFields(value: IResolvable | SecurityhubInsightFiltersUserDefinedFields[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedFields.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

---

##### `putVerificationState` <a name="putVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState"></a>

```typescript
public putVerificationState(value: IResolvable | SecurityhubInsightFiltersVerificationState[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

---

##### `putVulnerabilitiesExploitAvailable` <a name="putVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable"></a>

```typescript
public putVulnerabilitiesExploitAvailable(value: IResolvable | SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesExploitAvailable.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

---

##### `putVulnerabilitiesFixAvailable` <a name="putVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable"></a>

```typescript
public putVulnerabilitiesFixAvailable(value: IResolvable | SecurityhubInsightFiltersVulnerabilitiesFixAvailable[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVulnerabilitiesFixAvailable.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

---

##### `putWorkflowState` <a name="putWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState"></a>

```typescript
public putWorkflowState(value: IResolvable | SecurityhubInsightFiltersWorkflowState[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowState.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

---

##### `putWorkflowStatus` <a name="putWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus"></a>

```typescript
public putWorkflowStatus(value: IResolvable | SecurityhubInsightFiltersWorkflowStatus[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

---

##### `resetAwsAccountId` <a name="resetAwsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId"></a>

```typescript
public resetAwsAccountId(): void
```

##### `resetAwsAccountName` <a name="resetAwsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName"></a>

```typescript
public resetAwsAccountName(): void
```

##### `resetCompanyName` <a name="resetCompanyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName"></a>

```typescript
public resetCompanyName(): void
```

##### `resetComplianceAssociatedStandardsId` <a name="resetComplianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId"></a>

```typescript
public resetComplianceAssociatedStandardsId(): void
```

##### `resetComplianceSecurityControlId` <a name="resetComplianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId"></a>

```typescript
public resetComplianceSecurityControlId(): void
```

##### `resetComplianceSecurityControlParametersName` <a name="resetComplianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName"></a>

```typescript
public resetComplianceSecurityControlParametersName(): void
```

##### `resetComplianceSecurityControlParametersValue` <a name="resetComplianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue"></a>

```typescript
public resetComplianceSecurityControlParametersValue(): void
```

##### `resetComplianceStatus` <a name="resetComplianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus"></a>

```typescript
public resetComplianceStatus(): void
```

##### `resetConfidence` <a name="resetConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence"></a>

```typescript
public resetConfidence(): void
```

##### `resetCreatedAt` <a name="resetCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt"></a>

```typescript
public resetCreatedAt(): void
```

##### `resetCriticality` <a name="resetCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality"></a>

```typescript
public resetCriticality(): void
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetFindingProviderFieldsConfidence` <a name="resetFindingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence"></a>

```typescript
public resetFindingProviderFieldsConfidence(): void
```

##### `resetFindingProviderFieldsCriticality` <a name="resetFindingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality"></a>

```typescript
public resetFindingProviderFieldsCriticality(): void
```

##### `resetFindingProviderFieldsRelatedFindingsId` <a name="resetFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId"></a>

```typescript
public resetFindingProviderFieldsRelatedFindingsId(): void
```

##### `resetFindingProviderFieldsRelatedFindingsProductArn` <a name="resetFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn"></a>

```typescript
public resetFindingProviderFieldsRelatedFindingsProductArn(): void
```

##### `resetFindingProviderFieldsSeverityLabel` <a name="resetFindingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel"></a>

```typescript
public resetFindingProviderFieldsSeverityLabel(): void
```

##### `resetFindingProviderFieldsSeverityOriginal` <a name="resetFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal"></a>

```typescript
public resetFindingProviderFieldsSeverityOriginal(): void
```

##### `resetFindingProviderFieldsTypes` <a name="resetFindingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes"></a>

```typescript
public resetFindingProviderFieldsTypes(): void
```

##### `resetFirstObservedAt` <a name="resetFirstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt"></a>

```typescript
public resetFirstObservedAt(): void
```

##### `resetGeneratorId` <a name="resetGeneratorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId"></a>

```typescript
public resetGeneratorId(): void
```

##### `resetId` <a name="resetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId"></a>

```typescript
public resetId(): void
```

##### `resetKeyword` <a name="resetKeyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword"></a>

```typescript
public resetKeyword(): void
```

##### `resetLastObservedAt` <a name="resetLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt"></a>

```typescript
public resetLastObservedAt(): void
```

##### `resetMalwareName` <a name="resetMalwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName"></a>

```typescript
public resetMalwareName(): void
```

##### `resetMalwarePath` <a name="resetMalwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath"></a>

```typescript
public resetMalwarePath(): void
```

##### `resetMalwareState` <a name="resetMalwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState"></a>

```typescript
public resetMalwareState(): void
```

##### `resetMalwareType` <a name="resetMalwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType"></a>

```typescript
public resetMalwareType(): void
```

##### `resetNetworkDestinationDomain` <a name="resetNetworkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain"></a>

```typescript
public resetNetworkDestinationDomain(): void
```

##### `resetNetworkDestinationIpV4` <a name="resetNetworkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV4"></a>

```typescript
public resetNetworkDestinationIpV4(): void
```

##### `resetNetworkDestinationIpV6` <a name="resetNetworkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpV6"></a>

```typescript
public resetNetworkDestinationIpV6(): void
```

##### `resetNetworkDestinationPort` <a name="resetNetworkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort"></a>

```typescript
public resetNetworkDestinationPort(): void
```

##### `resetNetworkDirection` <a name="resetNetworkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection"></a>

```typescript
public resetNetworkDirection(): void
```

##### `resetNetworkProtocol` <a name="resetNetworkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol"></a>

```typescript
public resetNetworkProtocol(): void
```

##### `resetNetworkSourceDomain` <a name="resetNetworkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain"></a>

```typescript
public resetNetworkSourceDomain(): void
```

##### `resetNetworkSourceIpV4` <a name="resetNetworkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV4"></a>

```typescript
public resetNetworkSourceIpV4(): void
```

##### `resetNetworkSourceIpV6` <a name="resetNetworkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpV6"></a>

```typescript
public resetNetworkSourceIpV6(): void
```

##### `resetNetworkSourceMac` <a name="resetNetworkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac"></a>

```typescript
public resetNetworkSourceMac(): void
```

##### `resetNetworkSourcePort` <a name="resetNetworkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort"></a>

```typescript
public resetNetworkSourcePort(): void
```

##### `resetNoteText` <a name="resetNoteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText"></a>

```typescript
public resetNoteText(): void
```

##### `resetNoteUpdatedAt` <a name="resetNoteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt"></a>

```typescript
public resetNoteUpdatedAt(): void
```

##### `resetNoteUpdatedBy` <a name="resetNoteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy"></a>

```typescript
public resetNoteUpdatedBy(): void
```

##### `resetProcessLaunchedAt` <a name="resetProcessLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt"></a>

```typescript
public resetProcessLaunchedAt(): void
```

##### `resetProcessName` <a name="resetProcessName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName"></a>

```typescript
public resetProcessName(): void
```

##### `resetProcessParentPid` <a name="resetProcessParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid"></a>

```typescript
public resetProcessParentPid(): void
```

##### `resetProcessPath` <a name="resetProcessPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath"></a>

```typescript
public resetProcessPath(): void
```

##### `resetProcessPid` <a name="resetProcessPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid"></a>

```typescript
public resetProcessPid(): void
```

##### `resetProcessTerminatedAt` <a name="resetProcessTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt"></a>

```typescript
public resetProcessTerminatedAt(): void
```

##### `resetProductArn` <a name="resetProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn"></a>

```typescript
public resetProductArn(): void
```

##### `resetProductFields` <a name="resetProductFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields"></a>

```typescript
public resetProductFields(): void
```

##### `resetProductName` <a name="resetProductName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName"></a>

```typescript
public resetProductName(): void
```

##### `resetRecommendationText` <a name="resetRecommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText"></a>

```typescript
public resetRecommendationText(): void
```

##### `resetRecordState` <a name="resetRecordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState"></a>

```typescript
public resetRecordState(): void
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRegion"></a>

```typescript
public resetRegion(): void
```

##### `resetRelatedFindingsId` <a name="resetRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId"></a>

```typescript
public resetRelatedFindingsId(): void
```

##### `resetRelatedFindingsProductArn` <a name="resetRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn"></a>

```typescript
public resetRelatedFindingsProductArn(): void
```

##### `resetResourceApplicationArn` <a name="resetResourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationArn"></a>

```typescript
public resetResourceApplicationArn(): void
```

##### `resetResourceApplicationName` <a name="resetResourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceApplicationName"></a>

```typescript
public resetResourceApplicationName(): void
```

##### `resetResourceAwsEc2InstanceIamInstanceProfileArn` <a name="resetResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```typescript
public resetResourceAwsEc2InstanceIamInstanceProfileArn(): void
```

##### `resetResourceAwsEc2InstanceImageId` <a name="resetResourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId"></a>

```typescript
public resetResourceAwsEc2InstanceImageId(): void
```

##### `resetResourceAwsEc2InstanceIpV4Addresses` <a name="resetResourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV4Addresses"></a>

```typescript
public resetResourceAwsEc2InstanceIpV4Addresses(): void
```

##### `resetResourceAwsEc2InstanceIpV6Addresses` <a name="resetResourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpV6Addresses"></a>

```typescript
public resetResourceAwsEc2InstanceIpV6Addresses(): void
```

##### `resetResourceAwsEc2InstanceKeyName` <a name="resetResourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName"></a>

```typescript
public resetResourceAwsEc2InstanceKeyName(): void
```

##### `resetResourceAwsEc2InstanceLaunchedAt` <a name="resetResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt"></a>

```typescript
public resetResourceAwsEc2InstanceLaunchedAt(): void
```

##### `resetResourceAwsEc2InstanceSubnetId` <a name="resetResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId"></a>

```typescript
public resetResourceAwsEc2InstanceSubnetId(): void
```

##### `resetResourceAwsEc2InstanceType` <a name="resetResourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType"></a>

```typescript
public resetResourceAwsEc2InstanceType(): void
```

##### `resetResourceAwsEc2InstanceVpcId` <a name="resetResourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId"></a>

```typescript
public resetResourceAwsEc2InstanceVpcId(): void
```

##### `resetResourceAwsIamAccessKeyCreatedAt` <a name="resetResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt"></a>

```typescript
public resetResourceAwsIamAccessKeyCreatedAt(): void
```

##### `resetResourceAwsIamAccessKeyPrincipalName` <a name="resetResourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyPrincipalName"></a>

```typescript
public resetResourceAwsIamAccessKeyPrincipalName(): void
```

##### `resetResourceAwsIamAccessKeyStatus` <a name="resetResourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus"></a>

```typescript
public resetResourceAwsIamAccessKeyStatus(): void
```

##### `resetResourceAwsIamAccessKeyUserName` <a name="resetResourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName"></a>

```typescript
public resetResourceAwsIamAccessKeyUserName(): void
```

##### `resetResourceAwsIamUserUserName` <a name="resetResourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamUserUserName"></a>

```typescript
public resetResourceAwsIamUserUserName(): void
```

##### `resetResourceAwsS3BucketOwnerId` <a name="resetResourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId"></a>

```typescript
public resetResourceAwsS3BucketOwnerId(): void
```

##### `resetResourceAwsS3BucketOwnerName` <a name="resetResourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName"></a>

```typescript
public resetResourceAwsS3BucketOwnerName(): void
```

##### `resetResourceContainerImageId` <a name="resetResourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId"></a>

```typescript
public resetResourceContainerImageId(): void
```

##### `resetResourceContainerImageName` <a name="resetResourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName"></a>

```typescript
public resetResourceContainerImageName(): void
```

##### `resetResourceContainerLaunchedAt` <a name="resetResourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt"></a>

```typescript
public resetResourceContainerLaunchedAt(): void
```

##### `resetResourceContainerName` <a name="resetResourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName"></a>

```typescript
public resetResourceContainerName(): void
```

##### `resetResourceDetailsOther` <a name="resetResourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther"></a>

```typescript
public resetResourceDetailsOther(): void
```

##### `resetResourceId` <a name="resetResourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId"></a>

```typescript
public resetResourceId(): void
```

##### `resetResourcePartition` <a name="resetResourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition"></a>

```typescript
public resetResourcePartition(): void
```

##### `resetResourceRegion` <a name="resetResourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion"></a>

```typescript
public resetResourceRegion(): void
```

##### `resetResourceTags` <a name="resetResourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags"></a>

```typescript
public resetResourceTags(): void
```

##### `resetResourceType` <a name="resetResourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType"></a>

```typescript
public resetResourceType(): void
```

##### `resetSample` <a name="resetSample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSample"></a>

```typescript
public resetSample(): void
```

##### `resetSeverityLabel` <a name="resetSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel"></a>

```typescript
public resetSeverityLabel(): void
```

##### `resetSeverityNormalized` <a name="resetSeverityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityNormalized"></a>

```typescript
public resetSeverityNormalized(): void
```

##### `resetSeverityProduct` <a name="resetSeverityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityProduct"></a>

```typescript
public resetSeverityProduct(): void
```

##### `resetSourceUrl` <a name="resetSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl"></a>

```typescript
public resetSourceUrl(): void
```

##### `resetThreatIntelIndicatorCategory` <a name="resetThreatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory"></a>

```typescript
public resetThreatIntelIndicatorCategory(): void
```

##### `resetThreatIntelIndicatorLastObservedAt` <a name="resetThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt"></a>

```typescript
public resetThreatIntelIndicatorLastObservedAt(): void
```

##### `resetThreatIntelIndicatorSource` <a name="resetThreatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource"></a>

```typescript
public resetThreatIntelIndicatorSource(): void
```

##### `resetThreatIntelIndicatorSourceUrl` <a name="resetThreatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl"></a>

```typescript
public resetThreatIntelIndicatorSourceUrl(): void
```

##### `resetThreatIntelIndicatorType` <a name="resetThreatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType"></a>

```typescript
public resetThreatIntelIndicatorType(): void
```

##### `resetThreatIntelIndicatorValue` <a name="resetThreatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue"></a>

```typescript
public resetThreatIntelIndicatorValue(): void
```

##### `resetTitle` <a name="resetTitle" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle"></a>

```typescript
public resetTitle(): void
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType"></a>

```typescript
public resetType(): void
```

##### `resetUpdatedAt` <a name="resetUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt"></a>

```typescript
public resetUpdatedAt(): void
```

##### `resetUserDefinedFields` <a name="resetUserDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedFields"></a>

```typescript
public resetUserDefinedFields(): void
```

##### `resetVerificationState` <a name="resetVerificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState"></a>

```typescript
public resetVerificationState(): void
```

##### `resetVulnerabilitiesExploitAvailable` <a name="resetVulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesExploitAvailable"></a>

```typescript
public resetVulnerabilitiesExploitAvailable(): void
```

##### `resetVulnerabilitiesFixAvailable` <a name="resetVulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVulnerabilitiesFixAvailable"></a>

```typescript
public resetVulnerabilitiesFixAvailable(): void
```

##### `resetWorkflowState` <a name="resetWorkflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowState"></a>

```typescript
public resetWorkflowState(): void
```

##### `resetWorkflowStatus` <a name="resetWorkflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus"></a>

```typescript
public resetWorkflowStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId">awsAccountId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName">awsAccountName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName">companyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">complianceAssociatedStandardsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">complianceSecurityControlId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">complianceSecurityControlParametersName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">complianceSecurityControlParametersValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus">complianceStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence">confidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt">createdAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality">criticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description">description</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">findingProviderFieldsConfidence</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">findingProviderFieldsCriticality</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">findingProviderFieldsRelatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">findingProviderFieldsRelatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">findingProviderFieldsSeverityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">findingProviderFieldsSeverityOriginal</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">findingProviderFieldsTypes</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt">firstObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId">generatorId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id">id</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword">keyword</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt">lastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName">malwareName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath">malwarePath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState">malwareState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType">malwareType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">networkDestinationDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4">networkDestinationIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6">networkDestinationIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort">networkDestinationPort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection">networkDirection</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol">networkProtocol</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain">networkSourceDomain</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4">networkSourceIpV4</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6">networkSourceIpV6</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac">networkSourceMac</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort">networkSourcePort</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText">noteText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">noteUpdatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">noteUpdatedBy</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt">processLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName">processName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid">processParentPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath">processPath</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid">processPid</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt">processTerminatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn">productArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields">productFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName">productName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText">recommendationText</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState">recordState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region">region</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId">relatedFindingsId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">relatedFindingsProductArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn">resourceApplicationArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName">resourceApplicationName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">resourceAwsEc2InstanceIamInstanceProfileArn</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">resourceAwsEc2InstanceImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses">resourceAwsEc2InstanceIpV4Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses">resourceAwsEc2InstanceIpV6Addresses</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">resourceAwsEc2InstanceKeyName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">resourceAwsEc2InstanceLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">resourceAwsEc2InstanceSubnetId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">resourceAwsEc2InstanceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">resourceAwsEc2InstanceVpcId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">resourceAwsIamAccessKeyCreatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName">resourceAwsIamAccessKeyPrincipalName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">resourceAwsIamAccessKeyStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">resourceAwsIamAccessKeyUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName">resourceAwsIamUserUserName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">resourceAwsS3BucketOwnerId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">resourceAwsS3BucketOwnerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">resourceContainerImageId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">resourceContainerImageName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">resourceContainerLaunchedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName">resourceContainerName</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">resourceDetailsOther</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId">resourceId</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition">resourcePartition</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion">resourceRegion</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags">resourceTags</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType">resourceType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample">sample</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel">severityLabel</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized">severityNormalized</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct">severityProduct</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl">sourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">threatIntelIndicatorCategory</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">threatIntelIndicatorLastObservedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">threatIntelIndicatorSource</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">threatIntelIndicatorSourceUrl</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">threatIntelIndicatorType</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">threatIntelIndicatorValue</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title">title</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type">type</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt">updatedAt</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields">userDefinedFields</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState">verificationState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable">vulnerabilitiesExploitAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable">vulnerabilitiesFixAvailable</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState">workflowState</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus">workflowStatus</a></code> | <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput">awsAccountIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput">awsAccountNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput">companyNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput">complianceAssociatedStandardsIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput">complianceSecurityControlIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput">complianceSecurityControlParametersNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput">complianceSecurityControlParametersValueInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput">complianceStatusInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput">confidenceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput">createdAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput">criticalityInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput">descriptionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput">findingProviderFieldsConfidenceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput">findingProviderFieldsCriticalityInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput">findingProviderFieldsRelatedFindingsIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput">findingProviderFieldsRelatedFindingsProductArnInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput">findingProviderFieldsSeverityLabelInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput">findingProviderFieldsSeverityOriginalInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput">findingProviderFieldsTypesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput">firstObservedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput">generatorIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput">idInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput">keywordInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput">lastObservedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput">malwareNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput">malwarePathInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput">malwareStateInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput">malwareTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput">networkDestinationDomainInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input">networkDestinationIpV4Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input">networkDestinationIpV6Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput">networkDestinationPortInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput">networkDirectionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput">networkProtocolInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput">networkSourceDomainInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input">networkSourceIpV4Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input">networkSourceIpV6Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput">networkSourceMacInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput">networkSourcePortInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput">noteTextInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput">noteUpdatedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput">noteUpdatedByInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput">processLaunchedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput">processNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput">processParentPidInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput">processPathInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput">processPidInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput">processTerminatedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput">productArnInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput">productFieldsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput">productNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput">recommendationTextInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput">recordStateInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput">regionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput">relatedFindingsIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput">relatedFindingsProductArnInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput">resourceApplicationArnInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput">resourceApplicationNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput">resourceAwsEc2InstanceIamInstanceProfileArnInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput">resourceAwsEc2InstanceImageIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput">resourceAwsEc2InstanceIpV4AddressesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput">resourceAwsEc2InstanceIpV6AddressesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput">resourceAwsEc2InstanceKeyNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput">resourceAwsEc2InstanceLaunchedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput">resourceAwsEc2InstanceSubnetIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput">resourceAwsEc2InstanceTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput">resourceAwsEc2InstanceVpcIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput">resourceAwsIamAccessKeyCreatedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput">resourceAwsIamAccessKeyPrincipalNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput">resourceAwsIamAccessKeyStatusInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput">resourceAwsIamAccessKeyUserNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput">resourceAwsIamUserUserNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput">resourceAwsS3BucketOwnerIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput">resourceAwsS3BucketOwnerNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput">resourceContainerImageIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput">resourceContainerImageNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput">resourceContainerLaunchedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput">resourceContainerNameInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput">resourceDetailsOtherInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput">resourceIdInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput">resourcePartitionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput">resourceRegionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput">resourceTagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput">resourceTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput">sampleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput">severityLabelInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput">severityNormalizedInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput">severityProductInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput">sourceUrlInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput">threatIntelIndicatorCategoryInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput">threatIntelIndicatorLastObservedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput">threatIntelIndicatorSourceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput">threatIntelIndicatorSourceUrlInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput">threatIntelIndicatorTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput">threatIntelIndicatorValueInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput">titleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput">typeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput">updatedAtInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput">userDefinedFieldsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput">verificationStateInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput">vulnerabilitiesExploitAvailableInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput">vulnerabilitiesFixAvailableInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput">workflowStateInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput">workflowStatusInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `awsAccountId`<sup>Required</sup> <a name="awsAccountId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```typescript
public readonly awsAccountId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `awsAccountName`<sup>Required</sup> <a name="awsAccountName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```typescript
public readonly awsAccountName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `companyName`<sup>Required</sup> <a name="companyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName"></a>

```typescript
public readonly companyName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceAssociatedStandardsId`<sup>Required</sup> <a name="complianceAssociatedStandardsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```typescript
public readonly complianceAssociatedStandardsId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlId`<sup>Required</sup> <a name="complianceSecurityControlId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```typescript
public readonly complianceSecurityControlId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersName`<sup>Required</sup> <a name="complianceSecurityControlParametersName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```typescript
public readonly complianceSecurityControlParametersName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceSecurityControlParametersValue`<sup>Required</sup> <a name="complianceSecurityControlParametersValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```typescript
public readonly complianceSecurityControlParametersValue: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `complianceStatus`<sup>Required</sup> <a name="complianceStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```typescript
public readonly complianceStatus: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `confidence`<sup>Required</sup> <a name="confidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence"></a>

```typescript
public readonly confidence: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```typescript
public readonly createdAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `criticality`<sup>Required</sup> <a name="criticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality"></a>

```typescript
public readonly criticality: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description"></a>

```typescript
public readonly description: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsConfidence`<sup>Required</sup> <a name="findingProviderFieldsConfidence" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```typescript
public readonly findingProviderFieldsConfidence: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsCriticality`<sup>Required</sup> <a name="findingProviderFieldsCriticality" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```typescript
public readonly findingProviderFieldsCriticality: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `findingProviderFieldsRelatedFindingsId`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsRelatedFindingsProductArn`<sup>Required</sup> <a name="findingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsProductArn: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityLabel`<sup>Required</sup> <a name="findingProviderFieldsSeverityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```typescript
public readonly findingProviderFieldsSeverityLabel: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsSeverityOriginal`<sup>Required</sup> <a name="findingProviderFieldsSeverityOriginal" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```typescript
public readonly findingProviderFieldsSeverityOriginal: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `findingProviderFieldsTypes`<sup>Required</sup> <a name="findingProviderFieldsTypes" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```typescript
public readonly findingProviderFieldsTypes: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `firstObservedAt`<sup>Required</sup> <a name="firstObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```typescript
public readonly firstObservedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `generatorId`<sup>Required</sup> <a name="generatorId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```typescript
public readonly generatorId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id"></a>

```typescript
public readonly id: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `keyword`<sup>Required</sup> <a name="keyword" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword"></a>

```typescript
public readonly keyword: SecurityhubInsightFiltersKeywordList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a>

---

##### `lastObservedAt`<sup>Required</sup> <a name="lastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```typescript
public readonly lastObservedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `malwareName`<sup>Required</sup> <a name="malwareName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```typescript
public readonly malwareName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwarePath`<sup>Required</sup> <a name="malwarePath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```typescript
public readonly malwarePath: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwareState`<sup>Required</sup> <a name="malwareState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```typescript
public readonly malwareState: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malwareType`<sup>Required</sup> <a name="malwareType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```typescript
public readonly malwareType: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationDomain`<sup>Required</sup> <a name="networkDestinationDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```typescript
public readonly networkDestinationDomain: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkDestinationIpV4`<sup>Required</sup> <a name="networkDestinationIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4"></a>

```typescript
public readonly networkDestinationIpV4: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkDestinationIpV6`<sup>Required</sup> <a name="networkDestinationIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6"></a>

```typescript
public readonly networkDestinationIpV6: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkDestinationPort`<sup>Required</sup> <a name="networkDestinationPort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```typescript
public readonly networkDestinationPort: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `networkDirection`<sup>Required</sup> <a name="networkDirection" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```typescript
public readonly networkDirection: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkProtocol`<sup>Required</sup> <a name="networkProtocol" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```typescript
public readonly networkProtocol: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourceDomain`<sup>Required</sup> <a name="networkSourceDomain" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```typescript
public readonly networkSourceDomain: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourceIpV4`<sup>Required</sup> <a name="networkSourceIpV4" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4"></a>

```typescript
public readonly networkSourceIpV4: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkSourceIpV6`<sup>Required</sup> <a name="networkSourceIpV6" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6"></a>

```typescript
public readonly networkSourceIpV6: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `networkSourceMac`<sup>Required</sup> <a name="networkSourceMac" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```typescript
public readonly networkSourceMac: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `networkSourcePort`<sup>Required</sup> <a name="networkSourcePort" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```typescript
public readonly networkSourcePort: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `noteText`<sup>Required</sup> <a name="noteText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText"></a>

```typescript
public readonly noteText: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `noteUpdatedAt`<sup>Required</sup> <a name="noteUpdatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```typescript
public readonly noteUpdatedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `noteUpdatedBy`<sup>Required</sup> <a name="noteUpdatedBy" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```typescript
public readonly noteUpdatedBy: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processLaunchedAt`<sup>Required</sup> <a name="processLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```typescript
public readonly processLaunchedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `processName`<sup>Required</sup> <a name="processName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName"></a>

```typescript
public readonly processName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processParentPid`<sup>Required</sup> <a name="processParentPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```typescript
public readonly processParentPid: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `processPath`<sup>Required</sup> <a name="processPath" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath"></a>

```typescript
public readonly processPath: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `processPid`<sup>Required</sup> <a name="processPid" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid"></a>

```typescript
public readonly processPid: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `processTerminatedAt`<sup>Required</sup> <a name="processTerminatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```typescript
public readonly processTerminatedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `productArn`<sup>Required</sup> <a name="productArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn"></a>

```typescript
public readonly productArn: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `productFields`<sup>Required</sup> <a name="productFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields"></a>

```typescript
public readonly productFields: SecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `productName`<sup>Required</sup> <a name="productName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName"></a>

```typescript
public readonly productName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `recommendationText`<sup>Required</sup> <a name="recommendationText" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```typescript
public readonly recommendationText: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `recordState`<sup>Required</sup> <a name="recordState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState"></a>

```typescript
public readonly recordState: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.region"></a>

```typescript
public readonly region: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsId`<sup>Required</sup> <a name="relatedFindingsId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```typescript
public readonly relatedFindingsId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `relatedFindingsProductArn`<sup>Required</sup> <a name="relatedFindingsProductArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```typescript
public readonly relatedFindingsProductArn: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceApplicationArn`<sup>Required</sup> <a name="resourceApplicationArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArn"></a>

```typescript
public readonly resourceApplicationArn: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceApplicationName`<sup>Required</sup> <a name="resourceApplicationName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationName"></a>

```typescript
public readonly resourceApplicationName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIamInstanceProfileArn`<sup>Required</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```typescript
public readonly resourceAwsEc2InstanceIamInstanceProfileArn: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceImageId`<sup>Required</sup> <a name="resourceAwsEc2InstanceImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```typescript
public readonly resourceAwsEc2InstanceImageId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceIpV4Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpV4Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV4Addresses: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `resourceAwsEc2InstanceIpV6Addresses`<sup>Required</sup> <a name="resourceAwsEc2InstanceIpV6Addresses" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6Addresses"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV6Addresses: SecurityhubInsightFiltersNetworkSourceIpV4List;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4List">SecurityhubInsightFiltersNetworkSourceIpV4List</a>

---

##### `resourceAwsEc2InstanceKeyName`<sup>Required</sup> <a name="resourceAwsEc2InstanceKeyName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```typescript
public readonly resourceAwsEc2InstanceKeyName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceLaunchedAt`<sup>Required</sup> <a name="resourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```typescript
public readonly resourceAwsEc2InstanceLaunchedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsEc2InstanceSubnetId`<sup>Required</sup> <a name="resourceAwsEc2InstanceSubnetId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```typescript
public readonly resourceAwsEc2InstanceSubnetId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceType`<sup>Required</sup> <a name="resourceAwsEc2InstanceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```typescript
public readonly resourceAwsEc2InstanceType: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsEc2InstanceVpcId`<sup>Required</sup> <a name="resourceAwsEc2InstanceVpcId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```typescript
public readonly resourceAwsEc2InstanceVpcId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyCreatedAt`<sup>Required</sup> <a name="resourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```typescript
public readonly resourceAwsIamAccessKeyCreatedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceAwsIamAccessKeyPrincipalName`<sup>Required</sup> <a name="resourceAwsIamAccessKeyPrincipalName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalName"></a>

```typescript
public readonly resourceAwsIamAccessKeyPrincipalName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyStatus`<sup>Required</sup> <a name="resourceAwsIamAccessKeyStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```typescript
public readonly resourceAwsIamAccessKeyStatus: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamAccessKeyUserName`<sup>Required</sup> <a name="resourceAwsIamAccessKeyUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```typescript
public readonly resourceAwsIamAccessKeyUserName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsIamUserUserName`<sup>Required</sup> <a name="resourceAwsIamUserUserName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserName"></a>

```typescript
public readonly resourceAwsIamUserUserName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerId`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```typescript
public readonly resourceAwsS3BucketOwnerId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceAwsS3BucketOwnerName`<sup>Required</sup> <a name="resourceAwsS3BucketOwnerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```typescript
public readonly resourceAwsS3BucketOwnerName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageId`<sup>Required</sup> <a name="resourceContainerImageId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```typescript
public readonly resourceContainerImageId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerImageName`<sup>Required</sup> <a name="resourceContainerImageName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```typescript
public readonly resourceContainerImageName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceContainerLaunchedAt`<sup>Required</sup> <a name="resourceContainerLaunchedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```typescript
public readonly resourceContainerLaunchedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resourceContainerName`<sup>Required</sup> <a name="resourceContainerName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```typescript
public readonly resourceContainerName: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceDetailsOther`<sup>Required</sup> <a name="resourceDetailsOther" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```typescript
public readonly resourceDetailsOther: SecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceId`<sup>Required</sup> <a name="resourceId" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```typescript
public readonly resourceId: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourcePartition`<sup>Required</sup> <a name="resourcePartition" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```typescript
public readonly resourcePartition: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceRegion`<sup>Required</sup> <a name="resourceRegion" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```typescript
public readonly resourceRegion: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resourceTags`<sup>Required</sup> <a name="resourceTags" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```typescript
public readonly resourceTags: SecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resourceType`<sup>Required</sup> <a name="resourceType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```typescript
public readonly resourceType: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `sample`<sup>Required</sup> <a name="sample" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sample"></a>

```typescript
public readonly sample: SecurityhubInsightFiltersSampleList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList">SecurityhubInsightFiltersSampleList</a>

---

##### `severityLabel`<sup>Required</sup> <a name="severityLabel" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```typescript
public readonly severityLabel: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `severityNormalized`<sup>Required</sup> <a name="severityNormalized" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalized"></a>

```typescript
public readonly severityNormalized: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `severityProduct`<sup>Required</sup> <a name="severityProduct" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProduct"></a>

```typescript
public readonly severityProduct: SecurityhubInsightFiltersConfidenceList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `sourceUrl`<sup>Required</sup> <a name="sourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```typescript
public readonly sourceUrl: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorCategory`<sup>Required</sup> <a name="threatIntelIndicatorCategory" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```typescript
public readonly threatIntelIndicatorCategory: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorLastObservedAt`<sup>Required</sup> <a name="threatIntelIndicatorLastObservedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```typescript
public readonly threatIntelIndicatorLastObservedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `threatIntelIndicatorSource`<sup>Required</sup> <a name="threatIntelIndicatorSource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```typescript
public readonly threatIntelIndicatorSource: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorSourceUrl`<sup>Required</sup> <a name="threatIntelIndicatorSourceUrl" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```typescript
public readonly threatIntelIndicatorSourceUrl: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorType`<sup>Required</sup> <a name="threatIntelIndicatorType" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```typescript
public readonly threatIntelIndicatorType: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threatIntelIndicatorValue`<sup>Required</sup> <a name="threatIntelIndicatorValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```typescript
public readonly threatIntelIndicatorValue: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title"></a>

```typescript
public readonly title: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type"></a>

```typescript
public readonly type: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: SecurityhubInsightFiltersCreatedAtList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `userDefinedFields`<sup>Required</sup> <a name="userDefinedFields" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFields"></a>

```typescript
public readonly userDefinedFields: SecurityhubInsightFiltersResourceTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `verificationState`<sup>Required</sup> <a name="verificationState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```typescript
public readonly verificationState: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `vulnerabilitiesExploitAvailable`<sup>Required</sup> <a name="vulnerabilitiesExploitAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailable"></a>

```typescript
public readonly vulnerabilitiesExploitAvailable: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `vulnerabilitiesFixAvailable`<sup>Required</sup> <a name="vulnerabilitiesFixAvailable" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailable"></a>

```typescript
public readonly vulnerabilitiesFixAvailable: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `workflowState`<sup>Required</sup> <a name="workflowState" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowState"></a>

```typescript
public readonly workflowState: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `workflowStatus`<sup>Required</sup> <a name="workflowStatus" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```typescript
public readonly workflowStatus: SecurityhubInsightFiltersIdList;
```

- *Type:* <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `awsAccountIdInput`<sup>Optional</sup> <a name="awsAccountIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput"></a>

```typescript
public readonly awsAccountIdInput: IResolvable | SecurityhubInsightFiltersAwsAccountId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>[]

---

##### `awsAccountNameInput`<sup>Optional</sup> <a name="awsAccountNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput"></a>

```typescript
public readonly awsAccountNameInput: IResolvable | SecurityhubInsightFiltersAwsAccountName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>[]

---

##### `companyNameInput`<sup>Optional</sup> <a name="companyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput"></a>

```typescript
public readonly companyNameInput: IResolvable | SecurityhubInsightFiltersCompanyName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>[]

---

##### `complianceAssociatedStandardsIdInput`<sup>Optional</sup> <a name="complianceAssociatedStandardsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput"></a>

```typescript
public readonly complianceAssociatedStandardsIdInput: IResolvable | SecurityhubInsightFiltersComplianceAssociatedStandardsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>[]

---

##### `complianceSecurityControlIdInput`<sup>Optional</sup> <a name="complianceSecurityControlIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput"></a>

```typescript
public readonly complianceSecurityControlIdInput: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>[]

---

##### `complianceSecurityControlParametersNameInput`<sup>Optional</sup> <a name="complianceSecurityControlParametersNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput"></a>

```typescript
public readonly complianceSecurityControlParametersNameInput: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>[]

---

##### `complianceSecurityControlParametersValueInput`<sup>Optional</sup> <a name="complianceSecurityControlParametersValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput"></a>

```typescript
public readonly complianceSecurityControlParametersValueInput: IResolvable | SecurityhubInsightFiltersComplianceSecurityControlParametersValue[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>[]

---

##### `complianceStatusInput`<sup>Optional</sup> <a name="complianceStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput"></a>

```typescript
public readonly complianceStatusInput: IResolvable | SecurityhubInsightFiltersComplianceStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>[]

---

##### `confidenceInput`<sup>Optional</sup> <a name="confidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput"></a>

```typescript
public readonly confidenceInput: IResolvable | SecurityhubInsightFiltersConfidence[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>[]

---

##### `createdAtInput`<sup>Optional</sup> <a name="createdAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput"></a>

```typescript
public readonly createdAtInput: IResolvable | SecurityhubInsightFiltersCreatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>[]

---

##### `criticalityInput`<sup>Optional</sup> <a name="criticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput"></a>

```typescript
public readonly criticalityInput: IResolvable | SecurityhubInsightFiltersCriticality[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>[]

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: IResolvable | SecurityhubInsightFiltersDescription[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>[]

---

##### `findingProviderFieldsConfidenceInput`<sup>Optional</sup> <a name="findingProviderFieldsConfidenceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput"></a>

```typescript
public readonly findingProviderFieldsConfidenceInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsConfidence[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>[]

---

##### `findingProviderFieldsCriticalityInput`<sup>Optional</sup> <a name="findingProviderFieldsCriticalityInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput"></a>

```typescript
public readonly findingProviderFieldsCriticalityInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsCriticality[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>[]

---

##### `findingProviderFieldsRelatedFindingsIdInput`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsIdInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>[]

---

##### `findingProviderFieldsRelatedFindingsProductArnInput`<sup>Optional</sup> <a name="findingProviderFieldsRelatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput"></a>

```typescript
public readonly findingProviderFieldsRelatedFindingsProductArnInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>[]

---

##### `findingProviderFieldsSeverityLabelInput`<sup>Optional</sup> <a name="findingProviderFieldsSeverityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput"></a>

```typescript
public readonly findingProviderFieldsSeverityLabelInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>[]

---

##### `findingProviderFieldsSeverityOriginalInput`<sup>Optional</sup> <a name="findingProviderFieldsSeverityOriginalInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput"></a>

```typescript
public readonly findingProviderFieldsSeverityOriginalInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>[]

---

##### `findingProviderFieldsTypesInput`<sup>Optional</sup> <a name="findingProviderFieldsTypesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput"></a>

```typescript
public readonly findingProviderFieldsTypesInput: IResolvable | SecurityhubInsightFiltersFindingProviderFieldsTypes[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>[]

---

##### `firstObservedAtInput`<sup>Optional</sup> <a name="firstObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput"></a>

```typescript
public readonly firstObservedAtInput: IResolvable | SecurityhubInsightFiltersFirstObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>[]

---

##### `generatorIdInput`<sup>Optional</sup> <a name="generatorIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput"></a>

```typescript
public readonly generatorIdInput: IResolvable | SecurityhubInsightFiltersGeneratorId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>[]

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput"></a>

```typescript
public readonly idInput: IResolvable | SecurityhubInsightFiltersId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>[]

---

##### `keywordInput`<sup>Optional</sup> <a name="keywordInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput"></a>

```typescript
public readonly keywordInput: IResolvable | SecurityhubInsightFiltersKeyword[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>[]

---

##### `lastObservedAtInput`<sup>Optional</sup> <a name="lastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput"></a>

```typescript
public readonly lastObservedAtInput: IResolvable | SecurityhubInsightFiltersLastObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>[]

---

##### `malwareNameInput`<sup>Optional</sup> <a name="malwareNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput"></a>

```typescript
public readonly malwareNameInput: IResolvable | SecurityhubInsightFiltersMalwareName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>[]

---

##### `malwarePathInput`<sup>Optional</sup> <a name="malwarePathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput"></a>

```typescript
public readonly malwarePathInput: IResolvable | SecurityhubInsightFiltersMalwarePath[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>[]

---

##### `malwareStateInput`<sup>Optional</sup> <a name="malwareStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput"></a>

```typescript
public readonly malwareStateInput: IResolvable | SecurityhubInsightFiltersMalwareState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>[]

---

##### `malwareTypeInput`<sup>Optional</sup> <a name="malwareTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput"></a>

```typescript
public readonly malwareTypeInput: IResolvable | SecurityhubInsightFiltersMalwareType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>[]

---

##### `networkDestinationDomainInput`<sup>Optional</sup> <a name="networkDestinationDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput"></a>

```typescript
public readonly networkDestinationDomainInput: IResolvable | SecurityhubInsightFiltersNetworkDestinationDomain[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>[]

---

##### `networkDestinationIpV4Input`<sup>Optional</sup> <a name="networkDestinationIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV4Input"></a>

```typescript
public readonly networkDestinationIpV4Input: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV4[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV4">SecurityhubInsightFiltersNetworkDestinationIpV4</a>[]

---

##### `networkDestinationIpV6Input`<sup>Optional</sup> <a name="networkDestinationIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpV6Input"></a>

```typescript
public readonly networkDestinationIpV6Input: IResolvable | SecurityhubInsightFiltersNetworkDestinationIpV6[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpV6">SecurityhubInsightFiltersNetworkDestinationIpV6</a>[]

---

##### `networkDestinationPortInput`<sup>Optional</sup> <a name="networkDestinationPortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput"></a>

```typescript
public readonly networkDestinationPortInput: IResolvable | SecurityhubInsightFiltersNetworkDestinationPort[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>[]

---

##### `networkDirectionInput`<sup>Optional</sup> <a name="networkDirectionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput"></a>

```typescript
public readonly networkDirectionInput: IResolvable | SecurityhubInsightFiltersNetworkDirection[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>[]

---

##### `networkProtocolInput`<sup>Optional</sup> <a name="networkProtocolInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput"></a>

```typescript
public readonly networkProtocolInput: IResolvable | SecurityhubInsightFiltersNetworkProtocol[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>[]

---

##### `networkSourceDomainInput`<sup>Optional</sup> <a name="networkSourceDomainInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput"></a>

```typescript
public readonly networkSourceDomainInput: IResolvable | SecurityhubInsightFiltersNetworkSourceDomain[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>[]

---

##### `networkSourceIpV4Input`<sup>Optional</sup> <a name="networkSourceIpV4Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV4Input"></a>

```typescript
public readonly networkSourceIpV4Input: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV4[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV4">SecurityhubInsightFiltersNetworkSourceIpV4</a>[]

---

##### `networkSourceIpV6Input`<sup>Optional</sup> <a name="networkSourceIpV6Input" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpV6Input"></a>

```typescript
public readonly networkSourceIpV6Input: IResolvable | SecurityhubInsightFiltersNetworkSourceIpV6[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpV6">SecurityhubInsightFiltersNetworkSourceIpV6</a>[]

---

##### `networkSourceMacInput`<sup>Optional</sup> <a name="networkSourceMacInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput"></a>

```typescript
public readonly networkSourceMacInput: IResolvable | SecurityhubInsightFiltersNetworkSourceMac[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>[]

---

##### `networkSourcePortInput`<sup>Optional</sup> <a name="networkSourcePortInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput"></a>

```typescript
public readonly networkSourcePortInput: IResolvable | SecurityhubInsightFiltersNetworkSourcePort[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>[]

---

##### `noteTextInput`<sup>Optional</sup> <a name="noteTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput"></a>

```typescript
public readonly noteTextInput: IResolvable | SecurityhubInsightFiltersNoteText[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>[]

---

##### `noteUpdatedAtInput`<sup>Optional</sup> <a name="noteUpdatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput"></a>

```typescript
public readonly noteUpdatedAtInput: IResolvable | SecurityhubInsightFiltersNoteUpdatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>[]

---

##### `noteUpdatedByInput`<sup>Optional</sup> <a name="noteUpdatedByInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput"></a>

```typescript
public readonly noteUpdatedByInput: IResolvable | SecurityhubInsightFiltersNoteUpdatedBy[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>[]

---

##### `processLaunchedAtInput`<sup>Optional</sup> <a name="processLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput"></a>

```typescript
public readonly processLaunchedAtInput: IResolvable | SecurityhubInsightFiltersProcessLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>[]

---

##### `processNameInput`<sup>Optional</sup> <a name="processNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput"></a>

```typescript
public readonly processNameInput: IResolvable | SecurityhubInsightFiltersProcessName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>[]

---

##### `processParentPidInput`<sup>Optional</sup> <a name="processParentPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput"></a>

```typescript
public readonly processParentPidInput: IResolvable | SecurityhubInsightFiltersProcessParentPid[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>[]

---

##### `processPathInput`<sup>Optional</sup> <a name="processPathInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput"></a>

```typescript
public readonly processPathInput: IResolvable | SecurityhubInsightFiltersProcessPath[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>[]

---

##### `processPidInput`<sup>Optional</sup> <a name="processPidInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput"></a>

```typescript
public readonly processPidInput: IResolvable | SecurityhubInsightFiltersProcessPid[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>[]

---

##### `processTerminatedAtInput`<sup>Optional</sup> <a name="processTerminatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput"></a>

```typescript
public readonly processTerminatedAtInput: IResolvable | SecurityhubInsightFiltersProcessTerminatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>[]

---

##### `productArnInput`<sup>Optional</sup> <a name="productArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput"></a>

```typescript
public readonly productArnInput: IResolvable | SecurityhubInsightFiltersProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>[]

---

##### `productFieldsInput`<sup>Optional</sup> <a name="productFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput"></a>

```typescript
public readonly productFieldsInput: IResolvable | SecurityhubInsightFiltersProductFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>[]

---

##### `productNameInput`<sup>Optional</sup> <a name="productNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput"></a>

```typescript
public readonly productNameInput: IResolvable | SecurityhubInsightFiltersProductName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>[]

---

##### `recommendationTextInput`<sup>Optional</sup> <a name="recommendationTextInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput"></a>

```typescript
public readonly recommendationTextInput: IResolvable | SecurityhubInsightFiltersRecommendationText[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>[]

---

##### `recordStateInput`<sup>Optional</sup> <a name="recordStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput"></a>

```typescript
public readonly recordStateInput: IResolvable | SecurityhubInsightFiltersRecordState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>[]

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.regionInput"></a>

```typescript
public readonly regionInput: IResolvable | SecurityhubInsightFiltersRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRegion">SecurityhubInsightFiltersRegion</a>[]

---

##### `relatedFindingsIdInput`<sup>Optional</sup> <a name="relatedFindingsIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput"></a>

```typescript
public readonly relatedFindingsIdInput: IResolvable | SecurityhubInsightFiltersRelatedFindingsId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>[]

---

##### `relatedFindingsProductArnInput`<sup>Optional</sup> <a name="relatedFindingsProductArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput"></a>

```typescript
public readonly relatedFindingsProductArnInput: IResolvable | SecurityhubInsightFiltersRelatedFindingsProductArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>[]

---

##### `resourceApplicationArnInput`<sup>Optional</sup> <a name="resourceApplicationArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationArnInput"></a>

```typescript
public readonly resourceApplicationArnInput: IResolvable | SecurityhubInsightFiltersResourceApplicationArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationArn">SecurityhubInsightFiltersResourceApplicationArn</a>[]

---

##### `resourceApplicationNameInput`<sup>Optional</sup> <a name="resourceApplicationNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceApplicationNameInput"></a>

```typescript
public readonly resourceApplicationNameInput: IResolvable | SecurityhubInsightFiltersResourceApplicationName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceApplicationName">SecurityhubInsightFiltersResourceApplicationName</a>[]

---

##### `resourceAwsEc2InstanceIamInstanceProfileArnInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIamInstanceProfileArnInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput"></a>

```typescript
public readonly resourceAwsEc2InstanceIamInstanceProfileArnInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>[]

---

##### `resourceAwsEc2InstanceImageIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput"></a>

```typescript
public readonly resourceAwsEc2InstanceImageIdInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceImageId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>[]

---

##### `resourceAwsEc2InstanceIpV4AddressesInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpV4AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV4AddressesInput"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV4AddressesInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV4Addresses</a>[]

---

##### `resourceAwsEc2InstanceIpV6AddressesInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceIpV6AddressesInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpV6AddressesInput"></a>

```typescript
public readonly resourceAwsEc2InstanceIpV6AddressesInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpV6Addresses</a>[]

---

##### `resourceAwsEc2InstanceKeyNameInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceKeyNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput"></a>

```typescript
public readonly resourceAwsEc2InstanceKeyNameInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>[]

---

##### `resourceAwsEc2InstanceLaunchedAtInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput"></a>

```typescript
public readonly resourceAwsEc2InstanceLaunchedAtInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>[]

---

##### `resourceAwsEc2InstanceSubnetIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceSubnetIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput"></a>

```typescript
public readonly resourceAwsEc2InstanceSubnetIdInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>[]

---

##### `resourceAwsEc2InstanceTypeInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput"></a>

```typescript
public readonly resourceAwsEc2InstanceTypeInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>[]

---

##### `resourceAwsEc2InstanceVpcIdInput`<sup>Optional</sup> <a name="resourceAwsEc2InstanceVpcIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput"></a>

```typescript
public readonly resourceAwsEc2InstanceVpcIdInput: IResolvable | SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>[]

---

##### `resourceAwsIamAccessKeyCreatedAtInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyCreatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput"></a>

```typescript
public readonly resourceAwsIamAccessKeyCreatedAtInput: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>[]

---

##### `resourceAwsIamAccessKeyPrincipalNameInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyPrincipalNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyPrincipalNameInput"></a>

```typescript
public readonly resourceAwsIamAccessKeyPrincipalNameInput: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName">SecurityhubInsightFiltersResourceAwsIamAccessKeyPrincipalName</a>[]

---

##### `resourceAwsIamAccessKeyStatusInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput"></a>

```typescript
public readonly resourceAwsIamAccessKeyStatusInput: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>[]

---

##### `resourceAwsIamAccessKeyUserNameInput`<sup>Optional</sup> <a name="resourceAwsIamAccessKeyUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput"></a>

```typescript
public readonly resourceAwsIamAccessKeyUserNameInput: IResolvable | SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>[]

---

##### `resourceAwsIamUserUserNameInput`<sup>Optional</sup> <a name="resourceAwsIamUserUserNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamUserUserNameInput"></a>

```typescript
public readonly resourceAwsIamUserUserNameInput: IResolvable | SecurityhubInsightFiltersResourceAwsIamUserUserName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamUserUserName">SecurityhubInsightFiltersResourceAwsIamUserUserName</a>[]

---

##### `resourceAwsS3BucketOwnerIdInput`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput"></a>

```typescript
public readonly resourceAwsS3BucketOwnerIdInput: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>[]

---

##### `resourceAwsS3BucketOwnerNameInput`<sup>Optional</sup> <a name="resourceAwsS3BucketOwnerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput"></a>

```typescript
public readonly resourceAwsS3BucketOwnerNameInput: IResolvable | SecurityhubInsightFiltersResourceAwsS3BucketOwnerName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>[]

---

##### `resourceContainerImageIdInput`<sup>Optional</sup> <a name="resourceContainerImageIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput"></a>

```typescript
public readonly resourceContainerImageIdInput: IResolvable | SecurityhubInsightFiltersResourceContainerImageId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>[]

---

##### `resourceContainerImageNameInput`<sup>Optional</sup> <a name="resourceContainerImageNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput"></a>

```typescript
public readonly resourceContainerImageNameInput: IResolvable | SecurityhubInsightFiltersResourceContainerImageName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>[]

---

##### `resourceContainerLaunchedAtInput`<sup>Optional</sup> <a name="resourceContainerLaunchedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput"></a>

```typescript
public readonly resourceContainerLaunchedAtInput: IResolvable | SecurityhubInsightFiltersResourceContainerLaunchedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>[]

---

##### `resourceContainerNameInput`<sup>Optional</sup> <a name="resourceContainerNameInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput"></a>

```typescript
public readonly resourceContainerNameInput: IResolvable | SecurityhubInsightFiltersResourceContainerName[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>[]

---

##### `resourceDetailsOtherInput`<sup>Optional</sup> <a name="resourceDetailsOtherInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput"></a>

```typescript
public readonly resourceDetailsOtherInput: IResolvable | SecurityhubInsightFiltersResourceDetailsOther[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>[]

---

##### `resourceIdInput`<sup>Optional</sup> <a name="resourceIdInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput"></a>

```typescript
public readonly resourceIdInput: IResolvable | SecurityhubInsightFiltersResourceId[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>[]

---

##### `resourcePartitionInput`<sup>Optional</sup> <a name="resourcePartitionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput"></a>

```typescript
public readonly resourcePartitionInput: IResolvable | SecurityhubInsightFiltersResourcePartition[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>[]

---

##### `resourceRegionInput`<sup>Optional</sup> <a name="resourceRegionInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput"></a>

```typescript
public readonly resourceRegionInput: IResolvable | SecurityhubInsightFiltersResourceRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>[]

---

##### `resourceTagsInput`<sup>Optional</sup> <a name="resourceTagsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput"></a>

```typescript
public readonly resourceTagsInput: IResolvable | SecurityhubInsightFiltersResourceTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---

##### `resourceTypeInput`<sup>Optional</sup> <a name="resourceTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput"></a>

```typescript
public readonly resourceTypeInput: IResolvable | SecurityhubInsightFiltersResourceType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>[]

---

##### `sampleInput`<sup>Optional</sup> <a name="sampleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sampleInput"></a>

```typescript
public readonly sampleInput: IResolvable | SecurityhubInsightFiltersSample[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---

##### `severityLabelInput`<sup>Optional</sup> <a name="severityLabelInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput"></a>

```typescript
public readonly severityLabelInput: IResolvable | SecurityhubInsightFiltersSeverityLabel[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>[]

---

##### `severityNormalizedInput`<sup>Optional</sup> <a name="severityNormalizedInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityNormalizedInput"></a>

```typescript
public readonly severityNormalizedInput: IResolvable | SecurityhubInsightFiltersSeverityNormalized[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityNormalized">SecurityhubInsightFiltersSeverityNormalized</a>[]

---

##### `severityProductInput`<sup>Optional</sup> <a name="severityProductInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityProductInput"></a>

```typescript
public readonly severityProductInput: IResolvable | SecurityhubInsightFiltersSeverityProduct[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSeverityProduct">SecurityhubInsightFiltersSeverityProduct</a>[]

---

##### `sourceUrlInput`<sup>Optional</sup> <a name="sourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput"></a>

```typescript
public readonly sourceUrlInput: IResolvable | SecurityhubInsightFiltersSourceUrl[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>[]

---

##### `threatIntelIndicatorCategoryInput`<sup>Optional</sup> <a name="threatIntelIndicatorCategoryInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput"></a>

```typescript
public readonly threatIntelIndicatorCategoryInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorCategory[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>[]

---

##### `threatIntelIndicatorLastObservedAtInput`<sup>Optional</sup> <a name="threatIntelIndicatorLastObservedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput"></a>

```typescript
public readonly threatIntelIndicatorLastObservedAtInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>[]

---

##### `threatIntelIndicatorSourceInput`<sup>Optional</sup> <a name="threatIntelIndicatorSourceInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput"></a>

```typescript
public readonly threatIntelIndicatorSourceInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSource[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>[]

---

##### `threatIntelIndicatorSourceUrlInput`<sup>Optional</sup> <a name="threatIntelIndicatorSourceUrlInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput"></a>

```typescript
public readonly threatIntelIndicatorSourceUrlInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>[]

---

##### `threatIntelIndicatorTypeInput`<sup>Optional</sup> <a name="threatIntelIndicatorTypeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput"></a>

```typescript
public readonly threatIntelIndicatorTypeInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>[]

---

##### `threatIntelIndicatorValueInput`<sup>Optional</sup> <a name="threatIntelIndicatorValueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput"></a>

```typescript
public readonly threatIntelIndicatorValueInput: IResolvable | SecurityhubInsightFiltersThreatIntelIndicatorValue[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>[]

---

##### `titleInput`<sup>Optional</sup> <a name="titleInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput"></a>

```typescript
public readonly titleInput: IResolvable | SecurityhubInsightFiltersTitle[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>[]

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: IResolvable | SecurityhubInsightFiltersType[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>[]

---

##### `updatedAtInput`<sup>Optional</sup> <a name="updatedAtInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput"></a>

```typescript
public readonly updatedAtInput: IResolvable | SecurityhubInsightFiltersUpdatedAt[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>[]

---

##### `userDefinedFieldsInput`<sup>Optional</sup> <a name="userDefinedFieldsInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedFieldsInput"></a>

```typescript
public readonly userDefinedFieldsInput: IResolvable | SecurityhubInsightFiltersUserDefinedFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersUserDefinedFields">SecurityhubInsightFiltersUserDefinedFields</a>[]

---

##### `verificationStateInput`<sup>Optional</sup> <a name="verificationStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput"></a>

```typescript
public readonly verificationStateInput: IResolvable | SecurityhubInsightFiltersVerificationState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>[]

---

##### `vulnerabilitiesExploitAvailableInput`<sup>Optional</sup> <a name="vulnerabilitiesExploitAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesExploitAvailableInput"></a>

```typescript
public readonly vulnerabilitiesExploitAvailableInput: IResolvable | SecurityhubInsightFiltersVulnerabilitiesExploitAvailable[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesExploitAvailable">SecurityhubInsightFiltersVulnerabilitiesExploitAvailable</a>[]

---

##### `vulnerabilitiesFixAvailableInput`<sup>Optional</sup> <a name="vulnerabilitiesFixAvailableInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.vulnerabilitiesFixAvailableInput"></a>

```typescript
public readonly vulnerabilitiesFixAvailableInput: IResolvable | SecurityhubInsightFiltersVulnerabilitiesFixAvailable[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersVulnerabilitiesFixAvailable">SecurityhubInsightFiltersVulnerabilitiesFixAvailable</a>[]

---

##### `workflowStateInput`<sup>Optional</sup> <a name="workflowStateInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStateInput"></a>

```typescript
public readonly workflowStateInput: IResolvable | SecurityhubInsightFiltersWorkflowState[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowState">SecurityhubInsightFiltersWorkflowState</a>[]

---

##### `workflowStatusInput`<sup>Optional</sup> <a name="workflowStatusInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput"></a>

```typescript
public readonly workflowStatusInput: IResolvable | SecurityhubInsightFiltersWorkflowStatus[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFilters;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---


### SecurityhubInsightFiltersResourceTagsList <a name="SecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersResourceTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersResourceTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersResourceTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>[]

---


### SecurityhubInsightFiltersResourceTagsOutputReference <a name="SecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison">resetComparison</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComparison` <a name="resetComparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetComparison"></a>

```typescript
public resetComparison(): void
```

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput">comparisonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">comparison</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `comparisonInput`<sup>Optional</sup> <a name="comparisonInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput"></a>

```typescript
public readonly comparisonInput: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```typescript
public readonly comparison: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersResourceTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>

---


### SecurityhubInsightFiltersSampleList <a name="SecurityhubInsightFiltersSampleList" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersSampleList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get"></a>

```typescript
public get(index: number): SecurityhubInsightFiltersSampleOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersSample[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>[]

---


### SecurityhubInsightFiltersSampleOutputReference <a name="SecurityhubInsightFiltersSampleOutputReference" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer"></a>

```typescript
import { securityhubInsight } from '@cdktn/provider-awscc'

new securityhubInsight.SecurityhubInsightFiltersSampleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput">valueInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value">value</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.value"></a>

```typescript
public readonly value: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSampleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityhubInsightFiltersSample;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.securityhubInsight.SecurityhubInsightFiltersSample">SecurityhubInsightFiltersSample</a>

---



