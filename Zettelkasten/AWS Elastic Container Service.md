# AWS Elastic Container Service (ECS)
This is the way to run containers on AWS. Containers always run within an ECS Cluster, which runs across Availability Zones. Tasks are running containers based on a task definition, which is similar to docker compose, except only 10 containers can be defined in JSON instead of unlimited in YAML. Images that are used for Task containers can come from the Amazon Elastic Container Registry or other repositories, like Docker Hub. An ECS Service defines the management of tasks within a cluster in the long run, with configurations like how many of each there should be. Within an ECS Service, the Tasks actually run within an ECS Container instance, which can either be ran serverlessly using Fargate or ran on EC2 instances with ECS container agent running. The ECS Container instances can be configured to scale automatically using EC2 features. AWS Fargate handles scaling and management all on its own, but keep in mind the best use cases for serverless services. When using ECS, Elastic Load Balancing can be integrated across containers in any ECS container instance using ALB or NLB. You can even setup an on-premises environment to cooperate with the Amazon ECS control plane. From a high level, create a ECS cluster and create task definitions and services to get started using AWS ECS.

Images are built from Dockerfile and can be stored in different registries including DockerHub or Amazon Elastic Container Registry (ECR). ECR supports private repositories to protect your intellectual investments using AWS IAM for proper authorization to repositories and images. 

Understanding the difference between the two launch types for ECS, EC2 and Fargate, can dictate major differences in cost and ROI. With EC2 Launch Type, EC2 instances must be provisioned separately, either manually ([[or with some auto scaling service? which AWS service?]]). The costs are based on the EC2 usage. Storage options include EFS, FSx, and EBS. This is necessary in many cases for different reasons, i.e. the architecture between services requires more granular control. 

On the other hand, Fargate scales automatically and charges are based on running Tasks. The only storage integration option is EFS. Fargate even handles the optimization of the entire cluster automatically. 

When it comes to authorizing ECS container instances and Tasks, these are done through IAM Roles. There are Instance IAM Roles, Task IAM Roles, and for Fargate, Task Execution Roles. 

## Quick Tutorial
1. Create a cluster
2. Create a task definition
3. Launch tasks into the cluster

During creation, a cluster requires either AWS Fargate (serverless) or Amazon EC2 instances to be defined as the infrastructure. A cluster can also use ECS Anywhere to manually integrate with external container instances. In this case, we will use AWS Fargate. Open the newly created cluster in Cloud Formation to make sure the cluster is created properly and manage any errors. 

Now define a new task definition. For example, we can define a Task for an nginx reverse proxy. Define the OS / Architecture, Task size, and the Launch Type. Assign a Task IAM role if necessary and a Task Execution role for the container agent when using Fargate will be created if you don't already have one. Each container in the Task can be configured much like in docker compose v2, i.e. port mappings, aside from the additional configurations like marking the container essential and setting conditional resource allocation limits. At least one container must be marked as essential within each task definition. Log collection into Amazon CloudWatch is enabled by default. CloudWatch logs can become a source of insight into issues when they do inevitably arise.

Now back in the cluster, under Tasks, run a new task. Under deployment configuration, select Task and select the task definition under the Family field, which also provides the ability to select different versions of the same Task definition. This is also where the desired number of instances of the task are defined. Under Networking, configure the VPC for the Task, allowing communication between Tasks and services within a VPC. This is also where to define the security group(s) and mark whether to enable a Public IP directly to the Task. The other configurations including storage and overrides are optional but necessary in many actual scenarios. 

Now we can also define services, which allow us to define the capacity we want / need without specifying the amount of resources, just desired number of tasks. Services allow for a load balancer to be selected for the service. Defining a cluster Task vs Service uses the same task definitions, just different options, use cases, and available integrations. Services manage the deployment of individual Tasks, that's the key difference. 

## Closing Remarks
Tasks can also be scheduled from the cluster page, similar to the concept of a cron job. Keeping clusters defined has not cost. Charges are for running Tasks on Fargate or the EC2 instances themselves.
