import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Device Pool",
					"value": "Create Device Pool",
					"action": "Create Device Pool",
					"description": "Creates a device pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool"
						}
					}
				},
				{
					"name": "Create Instance Profile",
					"value": "Create Instance Profile",
					"action": "Create Instance Profile",
					"description": "Creates a profile that can be applied to one or more private fleet device instances.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile"
						}
					}
				},
				{
					"name": "Create Network Profile",
					"value": "Create Network Profile",
					"action": "Create Network Profile",
					"description": "Creates a network profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile"
						}
					}
				},
				{
					"name": "Create Project",
					"value": "Create Project",
					"action": "Create Project",
					"description": "Creates a project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateProject"
						}
					}
				},
				{
					"name": "Create Remote Access Session",
					"value": "Create Remote Access Session",
					"action": "Create Remote Access Session",
					"description": "Specifies and starts a remote access session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateRemoteAccessSession"
						}
					}
				},
				{
					"name": "Create Test Grid Project",
					"value": "Create Test Grid Project",
					"action": "Create Test Grid Project",
					"description": "Creates a Selenium testing project. Projects are used to track <a>TestGridSession</a> instances.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject"
						}
					}
				},
				{
					"name": "Create Test Grid URL",
					"value": "Create Test Grid URL",
					"action": "Create Test Grid URL",
					"description": "Creates a signed, short-term URL that can be passed to a Selenium <code>RemoteWebDriver</code> constructor.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl"
						}
					}
				},
				{
					"name": "Create Upload",
					"value": "Create Upload",
					"action": "Create Upload",
					"description": "Uploads an app or test scripts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateUpload"
						}
					}
				},
				{
					"name": "Create VPCE Configuration",
					"value": "Create VPCE Configuration",
					"action": "Create VPCE Configuration",
					"description": "Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration"
						}
					}
				},
				{
					"name": "Delete Device Pool",
					"value": "Delete Device Pool",
					"action": "Delete Device Pool",
					"description": "Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool"
						}
					}
				},
				{
					"name": "Delete Instance Profile",
					"value": "Delete Instance Profile",
					"action": "Delete Instance Profile",
					"description": "Deletes a profile that can be applied to one or more private device instances.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile"
						}
					}
				},
				{
					"name": "Delete Network Profile",
					"value": "Delete Network Profile",
					"action": "Delete Network Profile",
					"description": "Deletes a network profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile"
						}
					}
				},
				{
					"name": "Delete Project",
					"value": "Delete Project",
					"action": "Delete Project",
					"description": "<p>Deletes an AWS Device Farm project, given the project ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteProject"
						}
					}
				},
				{
					"name": "Delete Remote Access Session",
					"value": "Delete Remote Access Session",
					"action": "Delete Remote Access Session",
					"description": "Deletes a completed remote access session and its results.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession"
						}
					}
				},
				{
					"name": "Delete Run",
					"value": "Delete Run",
					"action": "Delete Run",
					"description": "<p>Deletes the run, given the run ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteRun"
						}
					}
				},
				{
					"name": "Delete Test Grid Project",
					"value": "Delete Test Grid Project",
					"action": "Delete Test Grid Project",
					"description": "<p> Deletes a Selenium testing project and all content generated under it. </p> <important> <p>You cannot undo this operation.</p> </important> <note> <p>You cannot delete a project if it has active sessions.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject"
						}
					}
				},
				{
					"name": "Delete Upload",
					"value": "Delete Upload",
					"action": "Delete Upload",
					"description": "Deletes an upload given the upload ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteUpload"
						}
					}
				},
				{
					"name": "Delete VPCE Configuration",
					"value": "Delete VPCE Configuration",
					"action": "Delete VPCE Configuration",
					"description": "Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration"
						}
					}
				},
				{
					"name": "Get Account Settings",
					"value": "Get Account Settings",
					"action": "Get Account Settings",
					"description": "Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings"
						}
					}
				},
				{
					"name": "Get Device",
					"value": "Get Device",
					"action": "Get Device",
					"description": "Gets information about a unique device type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetDevice"
						}
					}
				},
				{
					"name": "Get Device Instance",
					"value": "Get Device Instance",
					"action": "Get Device Instance",
					"description": "Returns information about a device instance that belongs to a private device fleet.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance"
						}
					}
				},
				{
					"name": "Get Device Pool",
					"value": "Get Device Pool",
					"action": "Get Device Pool",
					"description": "Gets information about a device pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetDevicePool"
						}
					}
				},
				{
					"name": "Get Device Pool Compatibility",
					"value": "Get Device Pool Compatibility",
					"action": "Get Device Pool Compatibility",
					"description": "Gets information about compatibility with a device pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetDevicePoolCompatibility"
						}
					}
				},
				{
					"name": "Get Instance Profile",
					"value": "Get Instance Profile",
					"action": "Get Instance Profile",
					"description": "Returns information about the specified instance profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile"
						}
					}
				},
				{
					"name": "Get Job",
					"value": "Get Job",
					"action": "Get Job",
					"description": "Gets information about a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetJob"
						}
					}
				},
				{
					"name": "Get Network Profile",
					"value": "Get Network Profile",
					"action": "Get Network Profile",
					"description": "Returns information about a network profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile"
						}
					}
				},
				{
					"name": "Get Offering Status",
					"value": "Get Offering Status",
					"action": "Get Offering Status",
					"description": "Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetOfferingStatus"
						}
					}
				},
				{
					"name": "Get Project",
					"value": "Get Project",
					"action": "Get Project",
					"description": "Gets information about a project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetProject"
						}
					}
				},
				{
					"name": "Get Remote Access Session",
					"value": "Get Remote Access Session",
					"action": "Get Remote Access Session",
					"description": "Returns a link to a currently running remote access session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetRemoteAccessSession"
						}
					}
				},
				{
					"name": "Get Run",
					"value": "Get Run",
					"action": "Get Run",
					"description": "Gets information about a run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetRun"
						}
					}
				},
				{
					"name": "Get Suite",
					"value": "Get Suite",
					"action": "Get Suite",
					"description": "Gets information about a suite.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetSuite"
						}
					}
				},
				{
					"name": "Get Test",
					"value": "Get Test",
					"action": "Get Test",
					"description": "Gets information about a test.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetTest"
						}
					}
				},
				{
					"name": "Get Test Grid Project",
					"value": "Get Test Grid Project",
					"action": "Get Test Grid Project",
					"description": "Retrieves information about a Selenium testing project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject"
						}
					}
				},
				{
					"name": "Get Test Grid Session",
					"value": "Get Test Grid Session",
					"action": "Get Test Grid Session",
					"description": "<p>A session is an instance of a browser created through a <code>RemoteWebDriver</code> with the URL from <a>CreateTestGridUrlResult$url</a>. You can use the following to look up sessions:</p> <ul> <li> <p>The session ARN (<a>GetTestGridSessionRequest$sessionArn</a>).</p> </li> <li> <p>The project ARN and a session ID (<a>GetTestGridSessionRequest$projectArn</a> and <a>GetTestGridSessionRequest$sessionId</a>).</p> </li> </ul> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession"
						}
					}
				},
				{
					"name": "Get Upload",
					"value": "Get Upload",
					"action": "Get Upload",
					"description": "Gets information about an upload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetUpload"
						}
					}
				},
				{
					"name": "Get VPCE Configuration",
					"value": "Get VPCE Configuration",
					"action": "Get VPCE Configuration",
					"description": "Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration"
						}
					}
				},
				{
					"name": "Install To Remote Access Session",
					"value": "Install To Remote Access Session",
					"action": "Install To Remote Access Session",
					"description": "Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession"
						}
					}
				},
				{
					"name": "List Artifacts",
					"value": "List Artifacts",
					"action": "List Artifacts",
					"description": "Gets information about artifacts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts"
						}
					}
				},
				{
					"name": "List Device Instances",
					"value": "List Device Instances",
					"action": "List Device Instances",
					"description": "Returns information about the private device instances associated with one or more AWS accounts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances"
						}
					}
				},
				{
					"name": "List Device Pools",
					"value": "List Device Pools",
					"action": "List Device Pools",
					"description": "Gets information about device pools.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools"
						}
					}
				},
				{
					"name": "List Devices",
					"value": "List Devices",
					"action": "List Devices",
					"description": "Gets information about unique device types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListDevices"
						}
					}
				},
				{
					"name": "List Instance Profiles",
					"value": "List Instance Profiles",
					"action": "List Instance Profiles",
					"description": "Returns information about all the instance profiles in an AWS account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles"
						}
					}
				},
				{
					"name": "List Jobs",
					"value": "List Jobs",
					"action": "List Jobs",
					"description": "Gets information about jobs for a given test run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListJobs"
						}
					}
				},
				{
					"name": "List Network Profiles",
					"value": "List Network Profiles",
					"action": "List Network Profiles",
					"description": "Returns the list of available network profiles.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles"
						}
					}
				},
				{
					"name": "List Offering Promotions",
					"value": "List Offering Promotions",
					"action": "List Offering Promotions",
					"description": "Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a <code>NotEligible</code> error if the caller is not permitted to invoke the operation. Contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a> if you must be able to invoke this operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions"
						}
					}
				},
				{
					"name": "List Offering Transactions",
					"value": "List Offering Transactions",
					"action": "List Offering Transactions",
					"description": "Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions"
						}
					}
				},
				{
					"name": "List Offerings",
					"value": "List Offerings",
					"action": "List Offerings",
					"description": "Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListOfferings"
						}
					}
				},
				{
					"name": "List Projects",
					"value": "List Projects",
					"action": "List Projects",
					"description": "Gets information about projects.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListProjects"
						}
					}
				},
				{
					"name": "List Remote Access Sessions",
					"value": "List Remote Access Sessions",
					"action": "List Remote Access Sessions",
					"description": "Returns a list of all currently running remote access sessions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListRemoteAccessSessions"
						}
					}
				},
				{
					"name": "List Runs",
					"value": "List Runs",
					"action": "List Runs",
					"description": "Gets information about runs, given an AWS Device Farm project ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListRuns"
						}
					}
				},
				{
					"name": "List Samples",
					"value": "List Samples",
					"action": "List Samples",
					"description": "Gets information about samples, given an AWS Device Farm job ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListSamples"
						}
					}
				},
				{
					"name": "List Suites",
					"value": "List Suites",
					"action": "List Suites",
					"description": "Gets information about test suites for a given job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListSuites"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "List the tags for an AWS Device Farm resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource"
						}
					}
				},
				{
					"name": "List Test Grid Projects",
					"value": "List Test Grid Projects",
					"action": "List Test Grid Projects",
					"description": "Gets a list of all Selenium testing projects in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects"
						}
					}
				},
				{
					"name": "List Test Grid Session Actions",
					"value": "List Test Grid Session Actions",
					"action": "List Test Grid Session Actions",
					"description": "Returns a list of the actions taken in a <a>TestGridSession</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions"
						}
					}
				},
				{
					"name": "List Test Grid Session Artifacts",
					"value": "List Test Grid Session Artifacts",
					"action": "List Test Grid Session Artifacts",
					"description": "Retrieves a list of artifacts created during the session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts"
						}
					}
				},
				{
					"name": "List Test Grid Sessions",
					"value": "List Test Grid Sessions",
					"action": "List Test Grid Sessions",
					"description": "Retrieves a list of sessions for a <a>TestGridProject</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions"
						}
					}
				},
				{
					"name": "List Tests",
					"value": "List Tests",
					"action": "List Tests",
					"description": "Gets information about tests in a given test suite.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListTests"
						}
					}
				},
				{
					"name": "List Unique Problems",
					"value": "List Unique Problems",
					"action": "List Unique Problems",
					"description": "<p>Gets information about unique problems, such as exceptions or crashes.</p> <p>Unique problems are defined as a single instance of an error across a run, job, or suite. For example, if a call in your application consistently raises an exception (<code>OutOfBoundsException in MyActivity.java:386</code>), <code>ListUniqueProblems</code> returns a single entry instead of many individual entries for that exception.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems"
						}
					}
				},
				{
					"name": "List Uploads",
					"value": "List Uploads",
					"action": "List Uploads",
					"description": "Gets information about uploads, given an AWS Device Farm project ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListUploads"
						}
					}
				},
				{
					"name": "List VPCE Configurations",
					"value": "List VPCE Configurations",
					"action": "List VPCE Configurations",
					"description": "Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations"
						}
					}
				},
				{
					"name": "Purchase Offering",
					"value": "Purchase Offering",
					"action": "Purchase Offering",
					"description": "Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.PurchaseOffering"
						}
					}
				},
				{
					"name": "Renew Offering",
					"value": "Renew Offering",
					"action": "Renew Offering",
					"description": "Explicitly sets the quantity of devices to renew for an offering, starting from the <code>effectiveDate</code> of the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href=\"mailto:aws-devicefarm-support@amazon.com\">aws-devicefarm-support@amazon.com</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.RenewOffering"
						}
					}
				},
				{
					"name": "Schedule Run",
					"value": "Schedule Run",
					"action": "Schedule Run",
					"description": "Schedules a run.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.ScheduleRun"
						}
					}
				},
				{
					"name": "Stop Job",
					"value": "Stop Job",
					"action": "Stop Job",
					"description": "Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.StopJob"
						}
					}
				},
				{
					"name": "Stop Remote Access Session",
					"value": "Stop Remote Access Session",
					"action": "Stop Remote Access Session",
					"description": "Ends a specified remote access session.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.StopRemoteAccessSession"
						}
					}
				},
				{
					"name": "Stop Run",
					"value": "Stop Run",
					"action": "Stop Run",
					"description": "Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.StopRun"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Deletes the specified tags from a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UntagResource"
						}
					}
				},
				{
					"name": "Update Device Instance",
					"value": "Update Device Instance",
					"action": "Update Device Instance",
					"description": "Updates information about a private device instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance"
						}
					}
				},
				{
					"name": "Update Device Pool",
					"value": "Update Device Pool",
					"action": "Update Device Pool",
					"description": "Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool"
						}
					}
				},
				{
					"name": "Update Instance Profile",
					"value": "Update Instance Profile",
					"action": "Update Instance Profile",
					"description": "Updates information about an existing private device instance profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile"
						}
					}
				},
				{
					"name": "Update Network Profile",
					"value": "Update Network Profile",
					"action": "Update Network Profile",
					"description": "Updates the network profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile"
						}
					}
				},
				{
					"name": "Update Project",
					"value": "Update Project",
					"action": "Update Project",
					"description": "Modifies the specified project name, given the project ARN and a new name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateProject"
						}
					}
				},
				{
					"name": "Update Test Grid Project",
					"value": "Update Test Grid Project",
					"action": "Update Test Grid Project",
					"description": "Change details of a project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject"
						}
					}
				},
				{
					"name": "Update Upload",
					"value": "Update Upload",
					"action": "Update Upload",
					"description": "Updates an uploaded test spec.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateUpload"
						}
					}
				},
				{
					"name": "Update VPCE Configuration",
					"value": "Update VPCE Configuration",
					"action": "Update VPCE Configuration",
					"description": "Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateDevicePool",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Device Pool",
					"value": "DeviceFarm_20150623.CreateDevicePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the project for the device pool.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The device pool's name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The device pool's description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {\n    \"operator\": {},\n    \"value\": {}\n  }\n]",
			"description": "The device pool's rules.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Max Devices",
			"name": "maxDevices",
			"type": "number",
			"default": 0,
			"description": "<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>",
			"routing": {
				"send": {
					"property": "maxDevices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Device Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateInstanceProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Instance Profile",
					"value": "DeviceFarm_20150623.CreateInstanceProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of your instance profile.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of your instance profile.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Package Cleanup",
			"name": "packageCleanup",
			"type": "boolean",
			"default": true,
			"description": "When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.",
			"routing": {
				"send": {
					"property": "packageCleanup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Exclude App Packages From Cleanup",
			"name": "excludeAppPackagesFromCleanup",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>",
			"routing": {
				"send": {
					"property": "excludeAppPackagesFromCleanup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Reboot After Use",
			"name": "rebootAfterUse",
			"type": "boolean",
			"default": true,
			"description": "When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.",
			"routing": {
				"send": {
					"property": "rebootAfterUse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateNetworkProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Network Profile",
					"value": "DeviceFarm_20150623.CreateNetworkProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to create a network profile.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the new network profile.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the network profile.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "CURATED",
			"description": "The type of network profile to create. Valid values are listed here.",
			"options": [
				{
					"name": "CURATED",
					"value": "CURATED"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Bandwidth Bits",
			"name": "uplinkBandwidthBits",
			"type": "number",
			"default": 0,
			"description": "The data throughput rate in bits per second, as an integer from 0 to 104857600.",
			"routing": {
				"send": {
					"property": "uplinkBandwidthBits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Bandwidth Bits",
			"name": "downlinkBandwidthBits",
			"type": "number",
			"default": 0,
			"description": "The data throughput rate in bits per second, as an integer from 0 to 104857600.",
			"routing": {
				"send": {
					"property": "downlinkBandwidthBits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Delay Ms",
			"name": "uplinkDelayMs",
			"type": "number",
			"default": 0,
			"description": "Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "uplinkDelayMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Delay Ms",
			"name": "downlinkDelayMs",
			"type": "number",
			"default": 0,
			"description": "Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "downlinkDelayMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Jitter Ms",
			"name": "uplinkJitterMs",
			"type": "number",
			"default": 0,
			"description": "Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "uplinkJitterMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Jitter Ms",
			"name": "downlinkJitterMs",
			"type": "number",
			"default": 0,
			"description": "Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "downlinkJitterMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Loss Percent",
			"name": "uplinkLossPercent",
			"type": "number",
			"default": 0,
			"description": "Proportion of transmitted packets that fail to arrive from 0 to 100 percent.",
			"routing": {
				"send": {
					"property": "uplinkLossPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Loss Percent",
			"name": "downlinkLossPercent",
			"type": "number",
			"default": 0,
			"description": "Proportion of received packets that fail to arrive from 0 to 100 percent.",
			"routing": {
				"send": {
					"property": "downlinkLossPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Network Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Project",
					"value": "DeviceFarm_20150623.CreateProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The project's name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Default Job Timeout Minutes",
			"name": "defaultJobTimeoutMinutes",
			"type": "number",
			"default": 0,
			"description": "Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.",
			"routing": {
				"send": {
					"property": "defaultJobTimeoutMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Vpc Config",
			"name": "vpcConfig",
			"type": "json",
			"default": "{\n  \"securityGroupIds\": [\n    null\n  ],\n  \"subnetIds\": {},\n  \"vpcId\": {}\n}",
			"description": "The VPC security groups and subnets that are attached to a project.",
			"routing": {
				"send": {
					"property": "vpcConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateRemoteAccessSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateRemoteAccessSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Remote Access Session",
					"value": "DeviceFarm_20150623.CreateRemoteAccessSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to create a remote access session.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Arn",
			"name": "deviceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the device for which you want to create a remote access session.",
			"routing": {
				"send": {
					"property": "deviceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Instance Arn",
			"name": "instanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the device instance for which you want to create a remote access session.",
			"routing": {
				"send": {
					"property": "instanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "SSH Public Key",
			"name": "sshPublicKey",
			"type": "string",
			"default": "",
			"description": "<p>Ignored. The public key of the <code>ssh</code> key pair you want to use for connecting to remote devices in your remote debugging session. This key is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href=\"https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html\">no longer supported</a>.</p>",
			"routing": {
				"send": {
					"property": "sshPublicKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Remote Debug Enabled",
			"name": "remoteDebugEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> if you want to access devices remotely for debugging in your remote access session.</p> <p>Remote debugging is <a href=\"https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html\">no longer supported</a>.</p>",
			"routing": {
				"send": {
					"property": "remoteDebugEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Remote Record Enabled",
			"name": "remoteRecordEnabled",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>true</code> to enable remote recording for the remote access session.",
			"routing": {
				"send": {
					"property": "remoteRecordEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Remote Record App Arn",
			"name": "remoteRecordAppArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the app to be recorded in the remote access session.",
			"routing": {
				"send": {
					"property": "remoteRecordAppArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the remote access session to create.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "clientId",
			"type": "string",
			"default": "",
			"description": "<p>Unique identifier for the client. If you want access to multiple devices on the same client, you should pass the same <code>clientId</code> value in each call to <code>CreateRemoteAccessSession</code>. This identifier is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href=\"https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html\">no longer supported</a>.</p>",
			"routing": {
				"send": {
					"property": "clientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "{\n  \"vpceConfigurationArns\": {}\n}",
			"description": "The configuration information for the remote access session request.",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Interaction Mode",
			"name": "interactionMode",
			"type": "options",
			"default": "INTERACTIVE",
			"description": "<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>",
			"options": [
				{
					"name": "INTERACTIVE",
					"value": "INTERACTIVE"
				},
				{
					"name": "NO VIDEO",
					"value": "NO_VIDEO"
				},
				{
					"name": "VIDEO ONLY",
					"value": "VIDEO_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "interactionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Skip App Resign",
			"name": "skipAppResign",
			"type": "boolean",
			"default": true,
			"description": "<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information on how Device Farm modifies your uploads during tests, see <a href=\"http://aws.amazon.com/device-farm/faqs/\">Do you modify my app?</a> </p>",
			"routing": {
				"send": {
					"property": "skipAppResign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateTestGridProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Test Grid Project",
					"value": "DeviceFarm_20150623.CreateTestGridProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Human-readable name of the Selenium testing project.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Human-readable description of the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Vpc Config",
			"name": "vpcConfig",
			"type": "json",
			"default": "{\n  \"securityGroupIds\": [\n    null\n  ],\n  \"subnetIds\": {},\n  \"vpcId\": {}\n}",
			"description": "The VPC security groups and subnets that are attached to a project.",
			"routing": {
				"send": {
					"property": "vpcConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid URL"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateTestGridUrl",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Test Grid URL",
					"value": "DeviceFarm_20150623.CreateTestGridUrl"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid URL"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "ARN (from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>) to associate with the short-term URL. ",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid URL"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expires In Seconds",
			"name": "expiresInSeconds",
			"type": "number",
			"default": 0,
			"description": "Lifetime, in seconds, of the URL.",
			"routing": {
				"send": {
					"property": "expiresInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid URL"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Test Grid URL"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateUpload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateUpload",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create Upload",
					"value": "DeviceFarm_20150623.CreateUpload"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the project for the upload.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The upload's file name. The name should not contain any forward slashes (<code>/</code>). If you are uploading an iOS app, the file name must end with the <code>.ipa</code> extension. If you are uploading an Android app, the file name must end with the <code>.apk</code> extension. For all others, the file name must end with the <code>.zip</code> file extension.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "ANDROID_APP",
			"description": "<p>The upload's upload type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul> <p> If you call <code>CreateUpload</code> with <code>WEB_APP</code> specified, AWS Device Farm throws an <code>ArgumentException</code> error.</p>",
			"options": [
				{
					"name": "ANDROID APP",
					"value": "ANDROID_APP"
				},
				{
					"name": "IOS APP",
					"value": "IOS_APP"
				},
				{
					"name": "WEB APP",
					"value": "WEB_APP"
				},
				{
					"name": "EXTERNAL DATA",
					"value": "EXTERNAL_DATA"
				},
				{
					"name": "APPIUM JAVA JUNIT TEST PACKAGE",
					"value": "APPIUM_JAVA_JUNIT_TEST_PACKAGE"
				},
				{
					"name": "APPIUM JAVA TESTNG TEST PACKAGE",
					"value": "APPIUM_JAVA_TESTNG_TEST_PACKAGE"
				},
				{
					"name": "APPIUM PYTHON TEST PACKAGE",
					"value": "APPIUM_PYTHON_TEST_PACKAGE"
				},
				{
					"name": "APPIUM NODE TEST PACKAGE",
					"value": "APPIUM_NODE_TEST_PACKAGE"
				},
				{
					"name": "APPIUM RUBY TEST PACKAGE",
					"value": "APPIUM_RUBY_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB JAVA JUNIT TEST PACKAGE",
					"value": "APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB JAVA TESTNG TEST PACKAGE",
					"value": "APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB PYTHON TEST PACKAGE",
					"value": "APPIUM_WEB_PYTHON_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB NODE TEST PACKAGE",
					"value": "APPIUM_WEB_NODE_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB RUBY TEST PACKAGE",
					"value": "APPIUM_WEB_RUBY_TEST_PACKAGE"
				},
				{
					"name": "CALABASH TEST PACKAGE",
					"value": "CALABASH_TEST_PACKAGE"
				},
				{
					"name": "INSTRUMENTATION TEST PACKAGE",
					"value": "INSTRUMENTATION_TEST_PACKAGE"
				},
				{
					"name": "UIAUTOMATION TEST PACKAGE",
					"value": "UIAUTOMATION_TEST_PACKAGE"
				},
				{
					"name": "UIAUTOMATOR TEST PACKAGE",
					"value": "UIAUTOMATOR_TEST_PACKAGE"
				},
				{
					"name": "XCTEST TEST PACKAGE",
					"value": "XCTEST_TEST_PACKAGE"
				},
				{
					"name": "XCTEST UI TEST PACKAGE",
					"value": "XCTEST_UI_TEST_PACKAGE"
				},
				{
					"name": "APPIUM JAVA JUNIT TEST SPEC",
					"value": "APPIUM_JAVA_JUNIT_TEST_SPEC"
				},
				{
					"name": "APPIUM JAVA TESTNG TEST SPEC",
					"value": "APPIUM_JAVA_TESTNG_TEST_SPEC"
				},
				{
					"name": "APPIUM PYTHON TEST SPEC",
					"value": "APPIUM_PYTHON_TEST_SPEC"
				},
				{
					"name": "APPIUM NODE TEST SPEC",
					"value": "APPIUM_NODE_TEST_SPEC"
				},
				{
					"name": "APPIUM RUBY TEST SPEC",
					"value": "APPIUM_RUBY_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB JAVA JUNIT TEST SPEC",
					"value": "APPIUM_WEB_JAVA_JUNIT_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB JAVA TESTNG TEST SPEC",
					"value": "APPIUM_WEB_JAVA_TESTNG_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB PYTHON TEST SPEC",
					"value": "APPIUM_WEB_PYTHON_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB NODE TEST SPEC",
					"value": "APPIUM_WEB_NODE_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB RUBY TEST SPEC",
					"value": "APPIUM_WEB_RUBY_TEST_SPEC"
				},
				{
					"name": "INSTRUMENTATION TEST SPEC",
					"value": "INSTRUMENTATION_TEST_SPEC"
				},
				{
					"name": "XCTEST UI TEST SPEC",
					"value": "XCTEST_UI_TEST_SPEC"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "contentType",
			"type": "string",
			"default": "",
			"description": "The upload's content type (for example, <code>application/octet-stream</code>).",
			"routing": {
				"send": {
					"property": "contentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.CreateVPCEConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Create VPCE Configuration",
					"value": "DeviceFarm_20150623.CreateVPCEConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpce Configuration Name",
			"name": "vpceConfigurationName",
			"type": "string",
			"default": "",
			"description": "The friendly name you give to your VPC endpoint configuration, to manage your configurations more easily.",
			"routing": {
				"send": {
					"property": "vpceConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpce Service Name",
			"name": "vpceServiceName",
			"type": "string",
			"default": "",
			"description": "The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.",
			"routing": {
				"send": {
					"property": "vpceServiceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service DNS Name",
			"name": "serviceDnsName",
			"type": "string",
			"default": "",
			"description": "The DNS name of the service running in your VPC that you want Device Farm to test.",
			"routing": {
				"send": {
					"property": "serviceDnsName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Vpce Configuration Description",
			"name": "vpceConfigurationDescription",
			"type": "string",
			"default": "",
			"description": "An optional description that provides details about your VPC endpoint configuration.",
			"routing": {
				"send": {
					"property": "vpceConfigurationDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Device Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteDevicePool",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Device Pool",
					"value": "DeviceFarm_20150623.DeleteDevicePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Device Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteInstanceProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Instance Profile",
					"value": "DeviceFarm_20150623.DeleteInstanceProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the instance profile you are requesting to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteNetworkProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Network Profile",
					"value": "DeviceFarm_20150623.DeleteNetworkProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The ARN of the network profile to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Network Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Project",
					"value": "DeviceFarm_20150623.DeleteProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Represents the Amazon Resource Name (ARN) of the Device Farm project to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteRemoteAccessSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Remote Access Session",
					"value": "DeviceFarm_20150623.DeleteRemoteAccessSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the session for which you want to delete remote access.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteRun",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Run",
					"value": "DeviceFarm_20150623.DeleteRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the run to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteTestGridProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Test Grid Project",
					"value": "DeviceFarm_20150623.DeleteTestGridProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Test Grid Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the project to delete, from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteUpload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteUpload",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete Upload",
					"value": "DeviceFarm_20150623.DeleteUpload"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.DeleteVPCEConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Delete VPCE Configuration",
					"value": "DeviceFarm_20150623.DeleteVPCEConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetAccountSettings",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Account Settings",
					"value": "DeviceFarm_20150623.GetAccountSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetDevice",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Device",
					"value": "DeviceFarm_20150623.GetDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The device type's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetDeviceInstance",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Device Instance",
					"value": "DeviceFarm_20150623.GetDeviceInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the instance you're requesting information about.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetDevicePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetDevicePool",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Device Pool",
					"value": "DeviceFarm_20150623.GetDevicePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The device pool's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetDevicePoolCompatibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetDevicePoolCompatibility",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Device Pool Compatibility",
					"value": "DeviceFarm_20150623.GetDevicePoolCompatibility"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Pool Arn",
			"name": "devicePoolArn",
			"type": "string",
			"default": "",
			"description": "The device pool's ARN.",
			"routing": {
				"send": {
					"property": "devicePoolArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "App Arn",
			"name": "appArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the app that is associated with the specified device pool.",
			"routing": {
				"send": {
					"property": "appArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "Test Type",
			"name": "testType",
			"type": "options",
			"default": "BUILTIN_FUZZ",
			"description": "<p>The test type for the specified device pool.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ.</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_PYTHON.</p> </li> <li> <p>APPIUM_NODE.</p> </li> <li> <p>APPIUM_RUBY.</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_WEB_PYTHON.</p> </li> <li> <p>APPIUM_WEB_NODE.</p> </li> <li> <p>APPIUM_WEB_RUBY.</p> </li> <li> <p>CALABASH.</p> </li> <li> <p>INSTRUMENTATION.</p> </li> <li> <p>UIAUTOMATION.</p> </li> <li> <p>UIAUTOMATOR.</p> </li> <li> <p>XCTEST.</p> </li> <li> <p>XCTEST_UI.</p> </li> </ul>",
			"options": [
				{
					"name": "BUILTIN FUZZ",
					"value": "BUILTIN_FUZZ"
				},
				{
					"name": "BUILTIN EXPLORER",
					"value": "BUILTIN_EXPLORER"
				},
				{
					"name": "WEB PERFORMANCE PROFILE",
					"value": "WEB_PERFORMANCE_PROFILE"
				},
				{
					"name": "APPIUM JAVA JUNIT",
					"value": "APPIUM_JAVA_JUNIT"
				},
				{
					"name": "APPIUM JAVA TESTNG",
					"value": "APPIUM_JAVA_TESTNG"
				},
				{
					"name": "APPIUM PYTHON",
					"value": "APPIUM_PYTHON"
				},
				{
					"name": "APPIUM NODE",
					"value": "APPIUM_NODE"
				},
				{
					"name": "APPIUM RUBY",
					"value": "APPIUM_RUBY"
				},
				{
					"name": "APPIUM WEB JAVA JUNIT",
					"value": "APPIUM_WEB_JAVA_JUNIT"
				},
				{
					"name": "APPIUM WEB JAVA TESTNG",
					"value": "APPIUM_WEB_JAVA_TESTNG"
				},
				{
					"name": "APPIUM WEB PYTHON",
					"value": "APPIUM_WEB_PYTHON"
				},
				{
					"name": "APPIUM WEB NODE",
					"value": "APPIUM_WEB_NODE"
				},
				{
					"name": "APPIUM WEB RUBY",
					"value": "APPIUM_WEB_RUBY"
				},
				{
					"name": "CALABASH",
					"value": "CALABASH"
				},
				{
					"name": "INSTRUMENTATION",
					"value": "INSTRUMENTATION"
				},
				{
					"name": "UIAUTOMATION",
					"value": "UIAUTOMATION"
				},
				{
					"name": "UIAUTOMATOR",
					"value": "UIAUTOMATOR"
				},
				{
					"name": "XCTEST",
					"value": "XCTEST"
				},
				{
					"name": "XCTEST UI",
					"value": "XCTEST_UI"
				},
				{
					"name": "REMOTE ACCESS RECORD",
					"value": "REMOTE_ACCESS_RECORD"
				},
				{
					"name": "REMOTE ACCESS REPLAY",
					"value": "REMOTE_ACCESS_REPLAY"
				}
			],
			"routing": {
				"send": {
					"property": "testType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "Test",
			"name": "test",
			"type": "json",
			"default": "{\n  \"testPackageArn\": {},\n  \"testSpecArn\": {},\n  \"filter\": {},\n  \"parameters\": {}\n}",
			"description": "Information about the uploaded test to be run against the device pool.",
			"routing": {
				"send": {
					"property": "test",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "{\n  \"networkProfileArn\": {},\n  \"locale\": {},\n  \"location\": {},\n  \"vpceConfigurationArns\": {},\n  \"customerArtifactPaths\": {},\n  \"radios\": {},\n  \"auxiliaryApps\": {},\n  \"billingMethod\": {}\n}",
			"description": "An object that contains information about the settings for a run.",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Pool Compatibility"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetInstanceProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Instance Profile",
					"value": "DeviceFarm_20150623.GetInstanceProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of an instance profile.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetJob",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Job",
					"value": "DeviceFarm_20150623.GetJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The job's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Network Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetNetworkProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Network Profile",
					"value": "DeviceFarm_20150623.GetNetworkProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Network Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The ARN of the network profile to return information about.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Network Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetOfferingStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Offering Status"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Offering Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetOfferingStatus",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Offering Status",
					"value": "DeviceFarm_20150623.GetOfferingStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Offering Status"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Offering Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Offering Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Project",
					"value": "DeviceFarm_20150623.GetProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The project's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetRemoteAccessSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetRemoteAccessSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Remote Access Session",
					"value": "DeviceFarm_20150623.GetRemoteAccessSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the remote access session about which you want to get session information.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetRun",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Run",
					"value": "DeviceFarm_20150623.GetRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The run's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetSuite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suite"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetSuite",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Suite",
					"value": "DeviceFarm_20150623.GetSuite"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suite"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The suite's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suite"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suite"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetTest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetTest",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Test",
					"value": "DeviceFarm_20150623.GetTest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The test's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetTestGridProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Test Grid Project",
					"value": "DeviceFarm_20150623.GetTestGridProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the Selenium testing project, from either <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetTestGridSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Test Grid Session",
					"value": "DeviceFarm_20150623.GetTestGridSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN for the project that this session belongs to. See <a>CreateTestGridProject</a> and <a>ListTestGridProjects</a>.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"description": "An ID associated with this session.",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "Session Arn",
			"name": "sessionArn",
			"type": "string",
			"default": "",
			"description": "An ARN that uniquely identifies a <a>TestGridSession</a>.",
			"routing": {
				"send": {
					"property": "sessionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Test Grid Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetUpload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetUpload",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get Upload",
					"value": "DeviceFarm_20150623.GetUpload"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The upload's ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.GetVPCEConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Get VPCE Configuration",
					"value": "DeviceFarm_20150623.GetVPCEConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Install To Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.InstallToRemoteAccessSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Install To Remote Access Session",
					"value": "DeviceFarm_20150623.InstallToRemoteAccessSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Install To Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Remote Access Session Arn",
			"name": "remoteAccessSessionArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the remote access session about which you are requesting information.",
			"routing": {
				"send": {
					"property": "remoteAccessSessionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Install To Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "App Arn",
			"name": "appArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the app about which you are requesting information.",
			"routing": {
				"send": {
					"property": "appArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Install To Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Install To Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListArtifacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListArtifacts",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Artifacts",
					"value": "DeviceFarm_20150623.ListArtifacts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The run, job, suite, or test ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "SCREENSHOT",
			"description": "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
			"options": [
				{
					"name": "SCREENSHOT",
					"value": "SCREENSHOT"
				},
				{
					"name": "FILE",
					"value": "FILE"
				},
				{
					"name": "LOG",
					"value": "LOG"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Artifacts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListDeviceInstances",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Device Instances",
					"value": "DeviceFarm_20150623.ListDeviceInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "An integer that specifies the maximum number of items you want to return in the API response.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListDevicePools",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListDevicePools",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Device Pools",
					"value": "DeviceFarm_20150623.ListDevicePools"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The project ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "CURATED",
			"description": "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
			"options": [
				{
					"name": "CURATED",
					"value": "CURATED"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Device Pools"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListDevices",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Devices",
					"value": "DeviceFarm_20150623.ListDevices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "[\n  {\n    \"operator\": {},\n    \"values\": {}\n  }\n]",
			"description": "<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href=\"https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html\">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Profiles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListInstanceProfiles",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Instance Profiles",
					"value": "DeviceFarm_20150623.ListInstanceProfiles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "An integer that specifies the maximum number of items you want to return in the API response.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListJobs",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Jobs",
					"value": "DeviceFarm_20150623.ListJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The run's Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListNetworkProfiles",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Network Profiles",
					"value": "DeviceFarm_20150623.ListNetworkProfiles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to list network profiles.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "CURATED",
			"description": "The type of network profile to return information about. Valid values are listed here.",
			"options": [
				{
					"name": "CURATED",
					"value": "CURATED"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Network Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Promotions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListOfferingPromotions",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Offering Promotions",
					"value": "DeviceFarm_20150623.ListOfferingPromotions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Promotions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Promotions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Promotions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Transactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Transactions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListOfferingTransactions",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Offering Transactions",
					"value": "DeviceFarm_20150623.ListOfferingTransactions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Transactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Transactions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offering Transactions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListOfferings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListOfferings",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Offerings",
					"value": "DeviceFarm_20150623.ListOfferings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListProjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListProjects",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Projects",
					"value": "DeviceFarm_20150623.ListProjects"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListRemoteAccessSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Remote Access Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListRemoteAccessSessions",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Remote Access Sessions",
					"value": "DeviceFarm_20150623.ListRemoteAccessSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Remote Access Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project about which you are requesting information.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Remote Access Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Remote Access Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Remote Access Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListRuns",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Runs",
					"value": "DeviceFarm_20150623.ListRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to list runs.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListSamples",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListSamples",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Samples",
					"value": "DeviceFarm_20150623.ListSamples"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the job used to list samples.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Samples"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListSuites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListSuites",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Suites",
					"value": "DeviceFarm_20150623.ListSuites"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The job's Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Suites"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Tags For Resource",
					"value": "DeviceFarm_20150623.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource or resources for which to list tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResult",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTestGridProjects",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Test Grid Projects",
					"value": "DeviceFarm_20150623.ListTestGridProjects"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"type": "number",
			"default": 0,
			"description": "Return no more than this number of results.",
			"routing": {
				"send": {
					"property": "maxResult",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "From a response, used to continue a paginated listing. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Projects"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResult",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTestGridSessionActions",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Test Grid Session Actions",
					"value": "DeviceFarm_20150623.ListTestGridSessionActions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session Arn",
			"name": "sessionArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the session to retrieve.",
			"routing": {
				"send": {
					"property": "sessionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"type": "number",
			"default": 0,
			"description": "The maximum number of sessions to return per response.",
			"routing": {
				"send": {
					"property": "maxResult",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResult",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTestGridSessionArtifacts",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Test Grid Session Artifacts",
					"value": "DeviceFarm_20150623.ListTestGridSessionArtifacts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Session Arn",
			"name": "sessionArn",
			"type": "string",
			"default": "",
			"description": "The ARN of a <a>TestGridSession</a>. ",
			"routing": {
				"send": {
					"property": "sessionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "VIDEO",
			"description": "Limit results to a specified type of artifact.",
			"options": [
				{
					"name": "VIDEO",
					"value": "VIDEO"
				},
				{
					"name": "LOG",
					"value": "LOG"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to be returned by a request.",
			"routing": {
				"send": {
					"property": "maxResult",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Session Artifacts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResult",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTestGridSessions",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Test Grid Sessions",
					"value": "DeviceFarm_20150623.ListTestGridSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "ARN of a <a>TestGridProject</a>.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "ACTIVE",
			"description": "Return only sessions in this state.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "CLOSED",
					"value": "CLOSED"
				},
				{
					"name": "ERRORED",
					"value": "ERRORED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Creation Time After",
			"name": "creationTimeAfter",
			"type": "string",
			"default": "",
			"description": "Return only sessions created after this time.",
			"routing": {
				"send": {
					"property": "creationTimeAfter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Creation Time Before",
			"name": "creationTimeBefore",
			"type": "string",
			"default": "",
			"description": "Return only sessions created before this time.",
			"routing": {
				"send": {
					"property": "creationTimeBefore",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "End Time After",
			"name": "endTimeAfter",
			"type": "string",
			"default": "",
			"description": "Return only sessions that ended after this time.",
			"routing": {
				"send": {
					"property": "endTimeAfter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "End Time Before",
			"name": "endTimeBefore",
			"type": "string",
			"default": "",
			"description": "Return only sessions that ended before this time.",
			"routing": {
				"send": {
					"property": "endTimeBefore",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Max Result",
			"name": "maxResult",
			"type": "number",
			"default": 0,
			"description": "Return only this many results at a time.",
			"routing": {
				"send": {
					"property": "maxResult",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Test Grid Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListTests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListTests",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Tests",
					"value": "DeviceFarm_20150623.ListTests"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The test suite's Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tests"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListUniqueProblems",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Unique Problems",
					"value": "DeviceFarm_20150623.ListUniqueProblems"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The unique problems' ARNs.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Unique Problems"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListUploads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListUploads",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List Uploads",
					"value": "DeviceFarm_20150623.ListUploads"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to list uploads.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "ANDROID_APP",
			"description": "<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>",
			"options": [
				{
					"name": "ANDROID APP",
					"value": "ANDROID_APP"
				},
				{
					"name": "IOS APP",
					"value": "IOS_APP"
				},
				{
					"name": "WEB APP",
					"value": "WEB_APP"
				},
				{
					"name": "EXTERNAL DATA",
					"value": "EXTERNAL_DATA"
				},
				{
					"name": "APPIUM JAVA JUNIT TEST PACKAGE",
					"value": "APPIUM_JAVA_JUNIT_TEST_PACKAGE"
				},
				{
					"name": "APPIUM JAVA TESTNG TEST PACKAGE",
					"value": "APPIUM_JAVA_TESTNG_TEST_PACKAGE"
				},
				{
					"name": "APPIUM PYTHON TEST PACKAGE",
					"value": "APPIUM_PYTHON_TEST_PACKAGE"
				},
				{
					"name": "APPIUM NODE TEST PACKAGE",
					"value": "APPIUM_NODE_TEST_PACKAGE"
				},
				{
					"name": "APPIUM RUBY TEST PACKAGE",
					"value": "APPIUM_RUBY_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB JAVA JUNIT TEST PACKAGE",
					"value": "APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB JAVA TESTNG TEST PACKAGE",
					"value": "APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB PYTHON TEST PACKAGE",
					"value": "APPIUM_WEB_PYTHON_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB NODE TEST PACKAGE",
					"value": "APPIUM_WEB_NODE_TEST_PACKAGE"
				},
				{
					"name": "APPIUM WEB RUBY TEST PACKAGE",
					"value": "APPIUM_WEB_RUBY_TEST_PACKAGE"
				},
				{
					"name": "CALABASH TEST PACKAGE",
					"value": "CALABASH_TEST_PACKAGE"
				},
				{
					"name": "INSTRUMENTATION TEST PACKAGE",
					"value": "INSTRUMENTATION_TEST_PACKAGE"
				},
				{
					"name": "UIAUTOMATION TEST PACKAGE",
					"value": "UIAUTOMATION_TEST_PACKAGE"
				},
				{
					"name": "UIAUTOMATOR TEST PACKAGE",
					"value": "UIAUTOMATOR_TEST_PACKAGE"
				},
				{
					"name": "XCTEST TEST PACKAGE",
					"value": "XCTEST_TEST_PACKAGE"
				},
				{
					"name": "XCTEST UI TEST PACKAGE",
					"value": "XCTEST_UI_TEST_PACKAGE"
				},
				{
					"name": "APPIUM JAVA JUNIT TEST SPEC",
					"value": "APPIUM_JAVA_JUNIT_TEST_SPEC"
				},
				{
					"name": "APPIUM JAVA TESTNG TEST SPEC",
					"value": "APPIUM_JAVA_TESTNG_TEST_SPEC"
				},
				{
					"name": "APPIUM PYTHON TEST SPEC",
					"value": "APPIUM_PYTHON_TEST_SPEC"
				},
				{
					"name": "APPIUM NODE TEST SPEC",
					"value": "APPIUM_NODE_TEST_SPEC"
				},
				{
					"name": "APPIUM RUBY TEST SPEC",
					"value": "APPIUM_RUBY_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB JAVA JUNIT TEST SPEC",
					"value": "APPIUM_WEB_JAVA_JUNIT_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB JAVA TESTNG TEST SPEC",
					"value": "APPIUM_WEB_JAVA_TESTNG_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB PYTHON TEST SPEC",
					"value": "APPIUM_WEB_PYTHON_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB NODE TEST SPEC",
					"value": "APPIUM_WEB_NODE_TEST_SPEC"
				},
				{
					"name": "APPIUM WEB RUBY TEST SPEC",
					"value": "APPIUM_WEB_RUBY_TEST_SPEC"
				},
				{
					"name": "INSTRUMENTATION TEST SPEC",
					"value": "INSTRUMENTATION_TEST_SPEC"
				},
				{
					"name": "XCTEST UI TEST SPEC",
					"value": "XCTEST_UI_TEST_SPEC"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Uploads"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPCE Configurations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ListVPCEConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 List VPCE Configurations",
					"value": "DeviceFarm_20150623.ListVPCEConfigurations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPCE Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "An integer that specifies the maximum number of items you want to return in the API response.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPCE Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPCE Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPCE Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.PurchaseOffering",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.PurchaseOffering",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Purchase Offering",
					"value": "DeviceFarm_20150623.PurchaseOffering"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Offering ID",
			"name": "offeringId",
			"type": "string",
			"default": "",
			"description": "The ID of the offering.",
			"routing": {
				"send": {
					"property": "offeringId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quantity",
			"name": "quantity",
			"type": "number",
			"default": 0,
			"description": "The number of device slots to purchase in an offering request.",
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Offering Promotion ID",
			"name": "offeringPromotionId",
			"type": "string",
			"default": "",
			"description": "The ID of the offering promotion to be applied to the purchase.",
			"routing": {
				"send": {
					"property": "offeringPromotionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.RenewOffering",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Renew Offering"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.RenewOffering",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Renew Offering",
					"value": "DeviceFarm_20150623.RenewOffering"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Renew Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Offering ID",
			"name": "offeringId",
			"type": "string",
			"default": "",
			"description": "The ID of a request to renew an offering.",
			"routing": {
				"send": {
					"property": "offeringId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Renew Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quantity",
			"name": "quantity",
			"type": "number",
			"default": 0,
			"description": "The quantity requested in an offering renewal.",
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Renew Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Renew Offering"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.ScheduleRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.ScheduleRun",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Schedule Run",
					"value": "DeviceFarm_20150623.ScheduleRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the project for the run to be scheduled.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "App Arn",
			"name": "appArn",
			"type": "string",
			"default": "",
			"description": "The ARN of an application package to run tests against, created with <a>CreateUpload</a>. See <a>ListUploads</a>.",
			"routing": {
				"send": {
					"property": "appArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Device Pool Arn",
			"name": "devicePoolArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the device pool for the run to be scheduled.",
			"routing": {
				"send": {
					"property": "devicePoolArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Device Selection Configuration",
			"name": "deviceSelectionConfiguration",
			"type": "json",
			"default": "{\n  \"filters\": [\n    {\n      \"attribute\": {},\n      \"operator\": {},\n      \"values\": {}\n    }\n  ],\n  \"maxDevices\": {}\n}",
			"description": "<p>The filter criteria used to dynamically select a set of devices for a test run and the maximum number of devices to be included in the run.</p> <p>Either <b> <code>devicePoolArn</code> </b> or <b> <code>deviceSelectionConfiguration</code> </b> is required in a request.</p>",
			"routing": {
				"send": {
					"property": "deviceSelectionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the run to be scheduled.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Test",
			"name": "test",
			"type": "json",
			"default": "{\n  \"testPackageArn\": {},\n  \"testSpecArn\": {},\n  \"filter\": {},\n  \"parameters\": {}\n}",
			"description": "Information about the test for the run to be scheduled.",
			"routing": {
				"send": {
					"property": "test",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "{\n  \"networkProfileArn\": {},\n  \"locale\": {},\n  \"location\": {},\n  \"vpceConfigurationArns\": {},\n  \"customerArtifactPaths\": {},\n  \"radios\": {},\n  \"auxiliaryApps\": {},\n  \"billingMethod\": {}\n}",
			"description": "Information about the settings for the run to be scheduled.",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Execution Configuration",
			"name": "executionConfiguration",
			"type": "json",
			"default": "{\n  \"accountsCleanup\": {},\n  \"appPackagesCleanup\": {},\n  \"videoCapture\": {},\n  \"skipAppResign\": {}\n}",
			"description": "Specifies configuration information about a test run, such as the execution timeout (in minutes).",
			"routing": {
				"send": {
					"property": "executionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Schedule Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.StopJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.StopJob",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Stop Job",
					"value": "DeviceFarm_20150623.StopJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Represents the Amazon Resource Name (ARN) of the Device Farm job to stop.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.StopRemoteAccessSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.StopRemoteAccessSession",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Stop Remote Access Session",
					"value": "DeviceFarm_20150623.StopRemoteAccessSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Remote Access Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the remote access session to stop.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Remote Access Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.StopRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.StopRun",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Stop Run",
					"value": "DeviceFarm_20150623.StopRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "Represents the Amazon Resource Name (ARN) of the Device Farm run to stop.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Tag Resource",
					"value": "DeviceFarm_20150623.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Untag Resource",
					"value": "DeviceFarm_20150623.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The keys of the tags to be removed.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateDeviceInstance",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Device Instance",
					"value": "DeviceFarm_20150623.UpdateDeviceInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the device instance.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"displayName": "Profile Arn",
			"name": "profileArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the profile that you want to associate with the device instance.",
			"routing": {
				"send": {
					"property": "profileArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings that you want to associate with the device instance.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateDevicePool",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Device Pool",
					"value": "DeviceFarm_20150623.UpdateDevicePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Device Farm device pool to update.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A string that represents the name of the device pool to update.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the device pool to update.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {\n    \"operator\": {},\n    \"value\": {}\n  }\n]",
			"description": "Represents the rules to modify for the device pool. Updating rules is optional. If you update rules for your request, the update replaces the existing rules.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Max Devices",
			"name": "maxDevices",
			"type": "number",
			"default": 0,
			"description": "<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and that meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p> <p>If you use this parameter in your request, you cannot use the <code>clearMaxDevices</code> parameter in the same request.</p>",
			"routing": {
				"send": {
					"property": "maxDevices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Clear Max Devices",
			"name": "clearMaxDevices",
			"type": "boolean",
			"default": true,
			"description": "<p>Sets whether the <code>maxDevices</code> parameter applies to your device pool. If you set this parameter to <code>true</code>, the <code>maxDevices</code> parameter does not apply, and Device Farm does not limit the number of devices that it adds to your device pool. In this case, Device Farm adds all available devices that meet the criteria specified in the <code>rules</code> parameter.</p> <p>If you use this parameter in your request, you cannot use the <code>maxDevices</code> parameter in the same request.</p>",
			"routing": {
				"send": {
					"property": "clearMaxDevices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateInstanceProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Instance Profile",
					"value": "DeviceFarm_20150623.UpdateInstanceProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the instance profile.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The updated name for your instance profile.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The updated description for your instance profile.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Package Cleanup",
			"name": "packageCleanup",
			"type": "boolean",
			"default": true,
			"description": "The updated choice for whether you want to specify package cleanup. The default value is <code>false</code> for private devices.",
			"routing": {
				"send": {
					"property": "packageCleanup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Exclude App Packages From Cleanup",
			"name": "excludeAppPackagesFromCleanup",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run is over.</p> <p>The list of packages is only considered if you set <code>packageCleanup</code> to <code>true</code>.</p>",
			"routing": {
				"send": {
					"property": "excludeAppPackagesFromCleanup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Reboot After Use",
			"name": "rebootAfterUse",
			"type": "boolean",
			"default": true,
			"description": "The updated choice for whether you want to reboot the device after use. The default value is <code>true</code>.",
			"routing": {
				"send": {
					"property": "rebootAfterUse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateNetworkProfile",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Network Profile",
					"value": "DeviceFarm_20150623.UpdateNetworkProfile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project for which you want to update network profile settings.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the network profile about which you are returning information.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the network profile about which you are returning information.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "CURATED",
			"description": "The type of network profile to return information about. Valid values are listed here.",
			"options": [
				{
					"name": "CURATED",
					"value": "CURATED"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Bandwidth Bits",
			"name": "uplinkBandwidthBits",
			"type": "number",
			"default": 0,
			"description": "The data throughput rate in bits per second, as an integer from 0 to 104857600.",
			"routing": {
				"send": {
					"property": "uplinkBandwidthBits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Bandwidth Bits",
			"name": "downlinkBandwidthBits",
			"type": "number",
			"default": 0,
			"description": "The data throughput rate in bits per second, as an integer from 0 to 104857600.",
			"routing": {
				"send": {
					"property": "downlinkBandwidthBits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Delay Ms",
			"name": "uplinkDelayMs",
			"type": "number",
			"default": 0,
			"description": "Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "uplinkDelayMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Delay Ms",
			"name": "downlinkDelayMs",
			"type": "number",
			"default": 0,
			"description": "Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "downlinkDelayMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Jitter Ms",
			"name": "uplinkJitterMs",
			"type": "number",
			"default": 0,
			"description": "Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "uplinkJitterMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Jitter Ms",
			"name": "downlinkJitterMs",
			"type": "number",
			"default": 0,
			"description": "Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.",
			"routing": {
				"send": {
					"property": "downlinkJitterMs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Uplink Loss Percent",
			"name": "uplinkLossPercent",
			"type": "number",
			"default": 0,
			"description": "Proportion of transmitted packets that fail to arrive from 0 to 100 percent.",
			"routing": {
				"send": {
					"property": "uplinkLossPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Downlink Loss Percent",
			"name": "downlinkLossPercent",
			"type": "number",
			"default": 0,
			"description": "Proportion of received packets that fail to arrive from 0 to 100 percent.",
			"routing": {
				"send": {
					"property": "downlinkLossPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Network Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Project",
					"value": "DeviceFarm_20150623.UpdateProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the project whose name to update.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A string that represents the new name of the project that you are updating.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Default Job Timeout Minutes",
			"name": "defaultJobTimeoutMinutes",
			"type": "number",
			"default": 0,
			"description": "The number of minutes a test run in the project executes before it times out.",
			"routing": {
				"send": {
					"property": "defaultJobTimeoutMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Vpc Config",
			"name": "vpcConfig",
			"type": "json",
			"default": "{\n  \"securityGroupIds\": [\n    null\n  ],\n  \"subnetIds\": {},\n  \"vpcId\": {}\n}",
			"description": "The VPC security groups and subnets that are attached to a project.",
			"routing": {
				"send": {
					"property": "vpcConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateTestGridProject",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Test Grid Project",
					"value": "DeviceFarm_20150623.UpdateTestGridProject"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Arn",
			"name": "projectArn",
			"type": "string",
			"default": "",
			"description": "ARN of the project to update.",
			"routing": {
				"send": {
					"property": "projectArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Human-readable name for the project.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Human-readable description for the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Vpc Config",
			"name": "vpcConfig",
			"type": "json",
			"default": "{\n  \"securityGroupIds\": [\n    null\n  ],\n  \"subnetIds\": {},\n  \"vpcId\": {}\n}",
			"description": "The VPC security groups and subnets that are attached to a project.",
			"routing": {
				"send": {
					"property": "vpcConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Test Grid Project"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateUpload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateUpload",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update Upload",
					"value": "DeviceFarm_20150623.UpdateUpload"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the uploaded test spec.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The upload's test spec file name. The name must not contain any forward slashes (/). The test spec file name must end with the <code>.yaml</code> or <code>.yml</code> file extension.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "contentType",
			"type": "string",
			"default": "",
			"description": "The upload's content type (for example, <code>application/x-yaml</code>).",
			"routing": {
				"send": {
					"property": "contentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "Edit Content",
			"name": "editContent",
			"type": "boolean",
			"default": true,
			"description": "Set to true if the YAML file has changed and must be updated. Otherwise, set to false.",
			"routing": {
				"send": {
					"property": "editContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "DeviceFarm_20150623.UpdateVPCEConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Device Farm 20150623 Update VPCE Configuration",
					"value": "DeviceFarm_20150623.UpdateVPCEConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Vpce Configuration Name",
			"name": "vpceConfigurationName",
			"type": "string",
			"default": "",
			"description": "The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.",
			"routing": {
				"send": {
					"property": "vpceConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Vpce Service Name",
			"name": "vpceServiceName",
			"type": "string",
			"default": "",
			"description": "The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.",
			"routing": {
				"send": {
					"property": "vpceServiceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Service DNS Name",
			"name": "serviceDnsName",
			"type": "string",
			"default": "",
			"description": "The DNS (domain) name used to connect to your private service in your VPC. The DNS name must not already be in use on the internet.",
			"routing": {
				"send": {
					"property": "serviceDnsName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Vpce Configuration Description",
			"name": "vpceConfigurationDescription",
			"type": "string",
			"default": "",
			"description": "An optional description that provides details about your VPC endpoint configuration.",
			"routing": {
				"send": {
					"property": "vpceConfigurationDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VPCE Configuration"
					]
				}
			}
		},
];
