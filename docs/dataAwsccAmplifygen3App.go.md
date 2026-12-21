# `dataAwsccAmplifygen3App` Submodule <a name="`dataAwsccAmplifygen3App` Submodule" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccAmplifygen3App <a name="DataAwsccAmplifygen3App" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3App(scope Construct, id *string, config DataAwsccAmplifygen3AppConfig) DataAwsccAmplifygen3App
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig">DataAwsccAmplifygen3AppConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig">DataAwsccAmplifygen3AppConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccAmplifygen3App resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.DataAwsccAmplifygen3App_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.DataAwsccAmplifygen3App_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.DataAwsccAmplifygen3App_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.DataAwsccAmplifygen3App_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccAmplifygen3App resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccAmplifygen3App to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccAmplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccAmplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appArn">AppArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appName">AppName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference">DataAwsccAmplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.previewEnvironment">PreviewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.productionEnvironment">ProductionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference">DataAwsccAmplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList">DataAwsccAmplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference">DataAwsccAmplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.id">Id</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `AppArn`<sup>Required</sup> <a name="AppArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appArn"></a>

```go
func AppArn() *string
```

- *Type:* *string

---

##### `AppName`<sup>Required</sup> <a name="AppName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.appName"></a>

```go
func AppName() *string
```

- *Type:* *string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.backend"></a>

```go
func Backend() DataAwsccAmplifygen3AppBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference">DataAwsccAmplifygen3AppBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `PreviewEnvironment`<sup>Required</sup> <a name="PreviewEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.previewEnvironment"></a>

```go
func PreviewEnvironment() DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `ProductionEnvironment`<sup>Required</sup> <a name="ProductionEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.productionEnvironment"></a>

```go
func ProductionEnvironment() DataAwsccAmplifygen3AppProductionEnvironmentOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.sourceConfig"></a>

```go
func SourceConfig() DataAwsccAmplifygen3AppSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference">DataAwsccAmplifygen3AppSourceConfigOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tags"></a>

```go
func Tags() DataAwsccAmplifygen3AppTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList">DataAwsccAmplifygen3AppTagsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.web"></a>

```go
func Web() DataAwsccAmplifygen3AppWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference">DataAwsccAmplifygen3AppWebOutputReference</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3App.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccAmplifygen3AppBackend <a name="DataAwsccAmplifygen3AppBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppBackend {

}
```


### DataAwsccAmplifygen3AppConfig <a name="DataAwsccAmplifygen3AppConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Id: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.id">Id</a></code> | <code>*string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/amplifygen3_app#id DataAwsccAmplifygen3App#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccAmplifygen3AppPreviewEnvironment <a name="DataAwsccAmplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironment {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackend <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentBackend {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWeb <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWeb {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig {

}
```


### DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironment <a name="DataAwsccAmplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironment {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackend <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentBackend {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWeb <a name="DataAwsccAmplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWeb {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig {

}
```


### DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig {

}
```


### DataAwsccAmplifygen3AppSourceConfig <a name="DataAwsccAmplifygen3AppSourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppSourceConfig {

}
```


### DataAwsccAmplifygen3AppSourceConfigGitHubSource <a name="DataAwsccAmplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppSourceConfigGitHubSource {

}
```


### DataAwsccAmplifygen3AppSourceConfigGitLabSource <a name="DataAwsccAmplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppSourceConfigGitLabSource {

}
```


### DataAwsccAmplifygen3AppTags <a name="DataAwsccAmplifygen3AppTags" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppTags {

}
```


### DataAwsccAmplifygen3AppWeb <a name="DataAwsccAmplifygen3AppWeb" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppWeb {

}
```


### DataAwsccAmplifygen3AppWebBuildConfig <a name="DataAwsccAmplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

&dataawsccamplifygen3app.DataAwsccAmplifygen3AppWebBuildConfig {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccAmplifygen3AppBackendOutputReference <a name="DataAwsccAmplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppBackendOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppBackendOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.migrationsDirectory">MigrationsDirectory</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend">DataAwsccAmplifygen3AppBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MigrationsDirectory`<sup>Required</sup> <a name="MigrationsDirectory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```go
func MigrationsDirectory() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackendOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppBackend">DataAwsccAmplifygen3AppBackend</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BackupRetentionDays`<sup>Required</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```go
func BackupRetentionDays() *f64
```

- *Type:* *f64

---

##### `MaxBackendCapacityUnits`<sup>Required</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```go
func MaxBackendCapacityUnits() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">Auth</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend">DataAwsccAmplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Auth`<sup>Required</sup> <a name="Auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```go
func Auth() *string
```

- *Type:* *string

---

##### `Database`<sup>Required</sup> <a name="Database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```go
func Database() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `DatabaseLogConfig`<sup>Required</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```go
func DatabaseLogConfig() DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackend">DataAwsccAmplifygen3AppPreviewEnvironmentBackend</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```go
func Get(index *f64) DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">Comment</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Comment`<sup>Required</sup> <a name="Comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```go
func Comment() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PresetConfig`<sup>Required</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```go
func PresetConfig() DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">Preset</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Preset`<sup>Required</sup> <a name="Preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```go
func Preset() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BuildNetworkConnectorArn`<sup>Required</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```go
func BuildNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `ComputeNetworkConnectorArn`<sup>Required</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```go
func ComputeNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">EnvironmentArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">EnvironmentName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">WafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment">DataAwsccAmplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```go
func Backend() DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `EnvironmentArn`<sup>Required</sup> <a name="EnvironmentArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```go
func EnvironmentArn() *string
```

- *Type:* *string

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```go
func EnvironmentName() *string
```

- *Type:* *string

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```go
func EnvironmentRoleArn() *string
```

- *Type:* *string

---

##### `EnvironmentRolePermissionMode`<sup>Required</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```go
func EnvironmentRolePermissionMode() *string
```

- *Type:* *string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```go
func EnvironmentVariables() DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `GradualRolloutConfig`<sup>Required</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```go
func GradualRolloutConfig() DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `NetworkConfig`<sup>Required</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```go
func NetworkConfig() DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```go
func SourceConfig() DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `WafLogConfigs`<sup>Required</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```go
func WafLogConfigs() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```go
func Web() DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironment">DataAwsccAmplifygen3AppPreviewEnvironment</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BranchMatchPatterns`<sup>Required</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```go
func BranchMatchPatterns() *[]*string
```

- *Type:* *[]*string

---

##### `DeploymentTriggerEvents`<sup>Required</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```go
func DeploymentTriggerEvents() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitSource`<sup>Required</sup> <a name="GitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```go
func GitSource() DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig">DataAwsccAmplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```go
func Get(index *f64) DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">RoutingMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RoutingMode`<sup>Required</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```go
func RoutingMode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb">DataAwsccAmplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AccessLogConfig`<sup>Required</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```go
func AccessLogConfig() DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `EnvironmentAliasConfig`<sup>Required</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```go
func EnvironmentAliasConfig() DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `SkewProtectionConfig`<sup>Required</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```go
func SkewProtectionConfig() DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWeb">DataAwsccAmplifygen3AppPreviewEnvironmentWeb</a>

---


### DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CookieMaxAgeSeconds`<sup>Required</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```go
func CookieMaxAgeSeconds() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">BackupRetentionDays</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">MaxBackendCapacityUnits</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BackupRetentionDays`<sup>Required</sup> <a name="BackupRetentionDays" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```go
func BackupRetentionDays() *f64
```

- *Type:* *f64

---

##### `MaxBackendCapacityUnits`<sup>Required</sup> <a name="MaxBackendCapacityUnits" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```go
func MaxBackendCapacityUnits() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabase</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.auth">Auth</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.database">Database</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.databaseLogConfig">DatabaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend">DataAwsccAmplifygen3AppProductionEnvironmentBackend</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Auth`<sup>Required</sup> <a name="Auth" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.auth"></a>

```go
func Auth() *string
```

- *Type:* *string

---

##### `Database`<sup>Required</sup> <a name="Database" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.database"></a>

```go
func Database() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseOutputReference</a>

---

##### `DatabaseLogConfig`<sup>Required</sup> <a name="DatabaseLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```go
func DatabaseLogConfig() DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackend">DataAwsccAmplifygen3AppProductionEnvironmentBackend</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get"></a>

```go
func Get(index *f64) DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.comment">Comment</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Comment`<sup>Required</sup> <a name="Comment" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```go
func Comment() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariables</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">PresetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PresetConfig`<sup>Required</sup> <a name="PresetConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```go
func PresetConfig() DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">Preset</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Preset`<sup>Required</sup> <a name="Preset" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```go
func Preset() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">BuildNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">ComputeNetworkConnectorArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BuildNetworkConnectorArn`<sup>Required</sup> <a name="BuildNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```go
func BuildNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `ComputeNetworkConnectorArn`<sup>Required</sup> <a name="ComputeNetworkConnectorArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```go
func ComputeNetworkConnectorArn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.backend">Backend</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentArn">EnvironmentArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentName">EnvironmentName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRoleArn">EnvironmentRoleArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRolePermissionMode">EnvironmentRolePermissionMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentVariables">EnvironmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.gradualRolloutConfig">GradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.networkConfig">NetworkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.sourceConfig">SourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.wafLogConfigs">WafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.web">Web</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment">DataAwsccAmplifygen3AppProductionEnvironment</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Backend`<sup>Required</sup> <a name="Backend" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.backend"></a>

```go
func Backend() DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentBackendOutputReference</a>

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `EnvironmentArn`<sup>Required</sup> <a name="EnvironmentArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentArn"></a>

```go
func EnvironmentArn() *string
```

- *Type:* *string

---

##### `EnvironmentName`<sup>Required</sup> <a name="EnvironmentName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentName"></a>

```go
func EnvironmentName() *string
```

- *Type:* *string

---

##### `EnvironmentRoleArn`<sup>Required</sup> <a name="EnvironmentRoleArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRoleArn"></a>

```go
func EnvironmentRoleArn() *string
```

- *Type:* *string

---

##### `EnvironmentRolePermissionMode`<sup>Required</sup> <a name="EnvironmentRolePermissionMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```go
func EnvironmentRolePermissionMode() *string
```

- *Type:* *string

---

##### `EnvironmentVariables`<sup>Required</sup> <a name="EnvironmentVariables" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.environmentVariables"></a>

```go
func EnvironmentVariables() DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList">DataAwsccAmplifygen3AppProductionEnvironmentEnvironmentVariablesList</a>

---

##### `GradualRolloutConfig`<sup>Required</sup> <a name="GradualRolloutConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```go
func GradualRolloutConfig() DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `NetworkConfig`<sup>Required</sup> <a name="NetworkConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.networkConfig"></a>

```go
func NetworkConfig() DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentNetworkConfigOutputReference</a>

---

##### `SourceConfig`<sup>Required</sup> <a name="SourceConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.sourceConfig"></a>

```go
func SourceConfig() DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference</a>

---

##### `WafLogConfigs`<sup>Required</sup> <a name="WafLogConfigs" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.wafLogConfigs"></a>

```go
func WafLogConfigs() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList</a>

---

##### `Web`<sup>Required</sup> <a name="Web" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.web"></a>

```go
func Web() DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironment
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironment">DataAwsccAmplifygen3AppProductionEnvironment</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">BranchMatchPatterns</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">DeploymentTriggerEvents</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BranchMatchPatterns`<sup>Required</sup> <a name="BranchMatchPatterns" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```go
func BranchMatchPatterns() *[]*string
```

- *Type:* *[]*string

---

##### `DeploymentTriggerEvents`<sup>Required</sup> <a name="DeploymentTriggerEvents" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```go
func DeploymentTriggerEvents() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.gitSource">GitSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitSource`<sup>Required</sup> <a name="GitSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```go
func GitSource() DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig">DataAwsccAmplifygen3AppProductionEnvironmentSourceConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get"></a>

```go
func Get(index *f64) DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigs</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">LogGroupArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LogGroupArn`<sup>Required</sup> <a name="LogGroupArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```go
func LogGroupArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">CloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.s3Config">S3Config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CloudwatchLogsConfig`<sup>Required</sup> <a name="CloudwatchLogsConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```go
func CloudwatchLogsConfig() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `S3Config`<sup>Required</sup> <a name="S3Config" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```go
func S3Config() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">BucketArn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BucketArn`<sup>Required</sup> <a name="BucketArn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```go
func BucketArn() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">RoutingMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RoutingMode`<sup>Required</sup> <a name="RoutingMode" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```go
func RoutingMode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.accessLogConfig">AccessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.environmentAliasConfig">EnvironmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.skewProtectionConfig">SkewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb">DataAwsccAmplifygen3AppProductionEnvironmentWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AccessLogConfig`<sup>Required</sup> <a name="AccessLogConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.accessLogConfig"></a>

```go
func AccessLogConfig() DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `EnvironmentAliasConfig`<sup>Required</sup> <a name="EnvironmentAliasConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```go
func EnvironmentAliasConfig() DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `SkewProtectionConfig`<sup>Required</sup> <a name="SkewProtectionConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```go
func SkewProtectionConfig() DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWeb">DataAwsccAmplifygen3AppProductionEnvironmentWeb</a>

---


### DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference <a name="DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">CookieMaxAgeSeconds</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CookieMaxAgeSeconds`<sup>Required</sup> <a name="CookieMaxAgeSeconds" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```go
func CookieMaxAgeSeconds() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig">DataAwsccAmplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

---


### DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">ProductionBranch</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">RepositoryUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource">DataAwsccAmplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ProductionBranch`<sup>Required</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```go
func ProductionBranch() *string
```

- *Type:* *string

---

##### `RepositoryUrl`<sup>Required</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```go
func RepositoryUrl() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppSourceConfigGitHubSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSource">DataAwsccAmplifygen3AppSourceConfigGitHubSource</a>

---


### DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">Owner</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">ProductionBranch</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">RepositoryUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource">DataAwsccAmplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```go
func Owner() *string
```

- *Type:* *string

---

##### `ProductionBranch`<sup>Required</sup> <a name="ProductionBranch" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```go
func ProductionBranch() *string
```

- *Type:* *string

---

##### `RepositoryUrl`<sup>Required</sup> <a name="RepositoryUrl" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```go
func RepositoryUrl() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppSourceConfigGitLabSource
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSource">DataAwsccAmplifygen3AppSourceConfigGitLabSource</a>

---


### DataAwsccAmplifygen3AppSourceConfigOutputReference <a name="DataAwsccAmplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppSourceConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppSourceConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitHubSource">GitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitLabSource">GitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig">DataAwsccAmplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitHubSource`<sup>Required</sup> <a name="GitHubSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```go
func GitHubSource() DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `GitLabSource`<sup>Required</sup> <a name="GitLabSource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```go
func GitLabSource() DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference">DataAwsccAmplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppSourceConfig">DataAwsccAmplifygen3AppSourceConfig</a>

---


### DataAwsccAmplifygen3AppTagsList <a name="DataAwsccAmplifygen3AppTagsList" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccAmplifygen3AppTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get"></a>

```go
func Get(index *f64) DataAwsccAmplifygen3AppTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccAmplifygen3AppTagsOutputReference <a name="DataAwsccAmplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccAmplifygen3AppTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags">DataAwsccAmplifygen3AppTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppTags">DataAwsccAmplifygen3AppTags</a>

---


### DataAwsccAmplifygen3AppWebBuildConfigOutputReference <a name="DataAwsccAmplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppWebBuildConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppWebBuildConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.buildCommand">BuildCommand</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.installCommand">InstallCommand</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">OutputDirectory</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">RootDirectory</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig">DataAwsccAmplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BuildCommand`<sup>Required</sup> <a name="BuildCommand" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```go
func BuildCommand() *string
```

- *Type:* *string

---

##### `InstallCommand`<sup>Required</sup> <a name="InstallCommand" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```go
func InstallCommand() *string
```

- *Type:* *string

---

##### `OutputDirectory`<sup>Required</sup> <a name="OutputDirectory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```go
func OutputDirectory() *string
```

- *Type:* *string

---

##### `RootDirectory`<sup>Required</sup> <a name="RootDirectory" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```go
func RootDirectory() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppWebBuildConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfig">DataAwsccAmplifygen3AppWebBuildConfig</a>

---


### DataAwsccAmplifygen3AppWebOutputReference <a name="DataAwsccAmplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/awscc/v2/dataawsccamplifygen3app"

dataawsccamplifygen3app.NewDataAwsccAmplifygen3AppWebOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccAmplifygen3AppWebOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.buildConfig">BuildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference">DataAwsccAmplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb">DataAwsccAmplifygen3AppWeb</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BuildConfig`<sup>Required</sup> <a name="BuildConfig" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.buildConfig"></a>

```go
func BuildConfig() DataAwsccAmplifygen3AppWebBuildConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebBuildConfigOutputReference">DataAwsccAmplifygen3AppWebBuildConfigOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWebOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccAmplifygen3AppWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccAmplifygen3App.DataAwsccAmplifygen3AppWeb">DataAwsccAmplifygen3AppWeb</a>

---



