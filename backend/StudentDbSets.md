# Student Entity DbSets Update

Please add the following DbSets to your `ApplicationDbContext.cs` file manually.

```csharp
public DbSet<Student> Students => Set<Student>();
public DbSet<StudentDocument> StudentDocuments => Set<StudentDocument>();
```
