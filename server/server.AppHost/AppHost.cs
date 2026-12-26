var builder = DistributedApplication.CreateBuilder(args);

builder.AddProject<Projects.server>("server");

builder.Build().Run();
