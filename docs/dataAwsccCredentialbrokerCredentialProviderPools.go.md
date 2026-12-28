# `dataAwsccCredentialbrokerCredentialProviderPools` Submodule <a name="`dataAwsccCredentialbrokerCredentialProviderPools` Submodule" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCredentialbrokerCredentialProviderPools <a name="DataAwsccCredentialbrokerCredentialProviderPools" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pools | awscc_credentialbroker_credential_provider_pools}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

dataawscccredentialbrokercredentialproviderpools.NewDataAwsccCredentialbrokerCredentialProviderPools(scope Construct, id *string, config DataAwsccCredentialbrokerCredentialProviderPoolsConfig) DataAwsccCredentialbrokerCredentialProviderPools
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig">DataAwsccCredentialbrokerCredentialProviderPoolsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig">DataAwsccCredentialbrokerCredentialProviderPoolsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPools resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

dataawscccredentialbrokercredentialproviderpools.DataAwsccCredentialbrokerCredentialProviderPools_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

dataawscccredentialbrokercredentialproviderpools.DataAwsccCredentialbrokerCredentialProviderPools_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

dataawscccredentialbrokercredentialproviderpools.DataAwsccCredentialbrokerCredentialProviderPools_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

dataawscccredentialbrokercredentialproviderpools.DataAwsccCredentialbrokerCredentialProviderPools_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataAwsccCredentialbrokerCredentialProviderPools resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataAwsccCredentialbrokerCredentialProviderPools to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataAwsccCredentialbrokerCredentialProviderPools that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/credentialbroker_credential_provider_pools#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCredentialbrokerCredentialProviderPools to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.ids">Ids</a></code> | <code>*[]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Ids`<sup>Required</sup> <a name="Ids" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.ids"></a>

```go
func Ids() *[]*string
```

- *Type:* *[]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPools.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCredentialbrokerCredentialProviderPoolsConfig <a name="DataAwsccCredentialbrokerCredentialProviderPoolsConfig" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-awscc-go/credentialbroker/v3/dataawscccredentialbrokercredentialproviderpools"

&dataawscccredentialbrokercredentialproviderpools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-awscc.dataAwsccCredentialbrokerCredentialProviderPools.DataAwsccCredentialbrokerCredentialProviderPoolsConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---



