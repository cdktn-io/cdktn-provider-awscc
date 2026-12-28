# `dataAwsccCloudextensionsProfile` Submodule <a name="`dataAwsccCloudextensionsProfile` Submodule" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCloudextensionsProfile <a name="DataAwsccCloudextensionsProfile" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile | awscc_cloudextensions_profile}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfile(scope Construct, id *string, config DataAwsccCloudextensionsProfileConfig) DataAwsccCloudextensionsProfile
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig">DataAwsccCloudextensionsProfileConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig">DataAwsccCloudextensionsProfileConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfile_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfile_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfile_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfile_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccCloudextensionsProfile to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccCloudextensionsProfile that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCloudextensionsProfile to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount">EntryCount</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults">ExtensionDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId">ProfileId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id">Id</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `EntryCount`<sup>Required</sup> <a name="EntryCount" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount"></a>

```go
func EntryCount() *f64
```

- *Type:* *f64

---

##### `ExtensionDefaults`<sup>Required</sup> <a name="ExtensionDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults"></a>

```go
func ExtensionDefaults() DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ProfileId`<sup>Required</sup> <a name="ProfileId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId"></a>

```go
func ProfileId() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags"></a>

```go
func Tags() DataAwsccCloudextensionsProfileTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCloudextensionsProfileConfig <a name="DataAwsccCloudextensionsProfileConfig" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileConfig {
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id">Id</a></code> | <code>*string</code> | Uniquely identifies the resource. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#id | DataAwsccCloudextensionsProfile#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCloudextensionsProfileExtensionDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaults {

}
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults {

}
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp {

}
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication {

}
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey {

}
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey {

}
```


### DataAwsccCloudextensionsProfileTags <a name="DataAwsccCloudextensionsProfileTags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

&dataawscccloudextensionsprofile.DataAwsccCloudextensionsProfileTags {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey">SecretKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```go
func AccessKeyId() *string
```

- *Type:* *string

---

##### `SecretKey`<sup>Required</sup> <a name="SecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```go
func SecretKey() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">Literal</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">Reference</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Literal`<sup>Required</sup> <a name="Literal" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```go
func Literal() *string
```

- *Type:* *string

---

##### `Reference`<sup>Required</sup> <a name="Reference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```go
func Reference() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">ExtensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none">None</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">RuntimeCredentials</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExtensionKey`<sup>Required</sup> <a name="ExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```go
func ExtensionKey() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `None`<sup>Required</sup> <a name="None" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```go
func None() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `RuntimeCredentials`<sup>Required</sup> <a name="RuntimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```go
func RuntimeCredentials() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```go
func Authentication() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http">Http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Http`<sup>Required</sup> <a name="Http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http"></a>

```go
func Http() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileExtensionDefaultsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole">ExecutionRole</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults">InterfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExecutionRole`<sup>Required</sup> <a name="ExecutionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole"></a>

```go
func ExecutionRole() *string
```

- *Type:* *string

---

##### `InterfaceDefaults`<sup>Required</sup> <a name="InterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults"></a>

```go
func InterfaceDefaults() DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileExtensionDefaults
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a>

---


### DataAwsccCloudextensionsProfileTagsList <a name="DataAwsccCloudextensionsProfileTagsList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileTagsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataAwsccCloudextensionsProfileTagsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get"></a>

```go
func Get(index *f64) DataAwsccCloudextensionsProfileTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataAwsccCloudextensionsProfileTagsOutputReference <a name="DataAwsccCloudextensionsProfileTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/cloudextensions/v3/dataawscccloudextensionsprofile"

dataawscccloudextensionsprofile.NewDataAwsccCloudextensionsProfileTagsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataAwsccCloudextensionsProfileTagsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataAwsccCloudextensionsProfileTags
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a>

---



