# Atomic vs Molecular Usage Guidelines

## 📋 **Overview**

This document provides clear guidelines for when to use atoms versus molecules in organism composition, ensuring consistent DRY adherence and enterprise-grade architecture across the QuietSpace UI Library.

---

## 🎯 **Core Principles**

### **Atomic Design Hierarchy**
```
Atoms → Molecules → Organisms → Templates → Pages
```

- **Atoms**: Basic building blocks (Button, Text, Container)
- **Molecules**: Combinations of atoms (CardGrid, ListContainer, TabList)
- **Organisms**: Complex UI components (Header, Footer, PageLayout)

---

## 🔬 **When to Use Atoms**

### **✅ Use Atoms When:**

1. **Simple Layout Structure**
   ```typescript
   // ✅ Good: Simple container with basic layout
   <Container variant="default" as="section">
     <Text variant="h1">Title</Text>
     <Text variant="body1">Content</Text>
   </Container>
   ```

2. **Individual Interactive Elements**
   ```typescript
   // ✅ Good: Single button or text element
   <Button variant="primary" onClick={handleClick}>
     Submit
   </Button>
   ```

3. **Semantic HTML Requirements**
   ```typescript
   // ✅ Good: Need specific semantic element
   <Container as="main" variant="default">
     {content}
   </Container>
   ```

4. **Custom Styling Needs**
   ```typescript
   // ✅ Good: Unique styling requirements
   <Container variant="default" style={{ customStyles }}>
     {content}
   </Container>
   ```

### **❌ Avoid Atoms When:**

1. **Repeated Component Patterns**
   ```typescript
   // ❌ Avoid: Repeating card structure
   <Container variant="default">
     <Container variant="default">
       <Text variant="h3">Card Title</Text>
       <Text variant="body1">Card Content</Text>
     </Container>
   </Container>
   ```

2. **Complex Component Logic**
   ```typescript
   // ❌ Avoid: Complex state management in atoms
   <Container variant="default">
     {/* Complex interaction logic */}
   </Container>
   ```

---

## 🧬 **When to Use Molecules**

### **✅ Use Molecules When:**

1. **Repeated Component Patterns**
   ```typescript
   // ✅ Good: Use CardGrid for multiple cards
   <CardGrid columns={3} gap="md">
     {cards.map(card => <Card key={card.id} {...card} />)}
   </CardGrid>
   ```

2. **List Management**
   ```typescript
   // ✅ Good: Use ListContainer for list items
   <ListContainer 
     items={listItems} 
     variant="unordered"
     clickable
   >
   </ListContainer>
   ```

3. **Navigation Components**
   ```typescript
   // ✅ Good: Use TabList for tab navigation
   <TabList tabs={tabs} activeTab={activeTab} onChange={handleChange}>
   </TabList>
   ```

4. **Form Groups**
   ```typescript
   // ✅ Good: Use InputWithAdornment for complex inputs
   <InputWithAdornment
     adornments={[{ content: <Icon />, position: 'start' }]}
   />
   ```

### **❌ Avoid Molecules When:**

1. **Simple One-Off Components**
   ```typescript
   // ❌ Avoid: Creating molecule for unique component
   <CustomMolecule>
     {/* Unique structure used only once */}
   </CustomMolecule>
   ```

2. **Over-Abstraction**
   ```typescript
   // ❌ Avoid: Unnecessary complexity
   <SimpleTextMolecule text="Hello" />
   // Better: <Text variant="body1">Hello</Text>
   ```

---

## 🏗️ **Organism Composition Guidelines**

### **✅ Recommended Patterns:**

1. **Mixed Atomic/Molecular Approach**
   ```typescript
   // ✅ Good: Combine atoms and molecules appropriately
   <Container as="section" variant="default">
     <Text variant="h2">Section Title</Text>
     <CardGrid columns={2}>
       {cards}
     </CardGrid>
     <Button variant="primary" onClick={loadMore}>
       Load More
     </Button>
   </Container>
   ```

2. **Semantic HTML with Atoms**
   ```typescript
   // ✅ Good: Use Container with 'as' prop for semantics
   <Container as="header" variant="default">
     <Container as="nav" variant="default">
       <Text variant="h1">Logo</Text>
     </Container>
   </Container>
   ```

3. **Molecule-Centric for Repetitive Patterns**
   ```typescript
   // ✅ Good: Use molecules for repeated patterns
   <Container as="main" variant="default">
     <ListContainer items={menuItems} clickable />
     <CardGrid columns={3}>
       {contentCards}
     </CardGrid>
   </Container>
   ```

### **❌ Anti-Patterns:**

1. **Over-Using Atoms**
   ```typescript
   // ❌ Avoid: Excessive atomic composition
   <Container>
     <Container>
       <Container>
         <Text>Title</Text>
         <Text>Content</Text>
       </Container>
     </Container>
   </Container>
   ```

2. **Ignoring Semantic HTML**
   ```typescript
   // ❌ Avoid: Losing semantic meaning
   <Container variant="default">
     {/* Should be <main> */}
   </Container>
   ```

---

## 📊 **Decision Matrix**

| **Scenario** | **Use Atoms** | **Use Molecules** | **Recommendation** |
|--------------|---------------|-------------------|-------------------|
| **Simple layout** | ✅ | ❌ | Use atoms |
| **Repeated patterns** | ❌ | ✅ | Use molecules |
| **Semantic HTML needed** | ✅ | ❌ | Use atoms with 'as' prop |
| **Complex interactions** | ❌ | ✅ | Use molecules |
| **One-off components** | ✅ | ❌ | Use atoms |
| **List management** | ❌ | ✅ | Use ListContainer |
| **Grid layouts** | ❌ | ✅ | Use CardGrid |
| **Navigation** | ❌ | ✅ | Use TabList/TabPanel |

---

## 🎯 **Best Practices**

### **1. Start with Atoms**
- Begin with atomic composition
- Identify repeated patterns
- Extract to molecules when repetition occurs

### **2. Maintain Semantic HTML**
- Use Container with 'as' prop for semantic elements
- Preserve accessibility and WCAG compliance
- Don't sacrifice semantics for atomic composition

### **3. Consider Reusability**
- Create molecules for patterns used 3+ times
- Keep molecules focused and single-purpose
- Avoid over-abstraction

### **4. Theme Integration**
- Ensure all atoms and molecules support theme props
- Maintain consistent theming across composition levels
- Test theme variations thoroughly

### **5. Performance Considerations**
- Atoms are lightweight and performant
- Molecules add slight overhead but provide better DRY
- Balance reusability with performance needs

---

## 🔧 **Implementation Checklist**

### **Before Creating a Molecule:**
- [ ] Pattern is used in 3+ places
- [ ] Complex atomic composition (5+ atoms)
- [ ] Shared logic or state management
- [ ] Consistent styling requirements

### **After Creating a Molecule:**
- [ ] Comprehensive TypeScript interfaces
- [ ] Theme prop support
- [ ] Accessibility compliance
- [ ] Build validation passes
- [ ] Documentation updated

### **Organism Composition Review:**
- [ ] Semantic HTML preserved
- [ ] Appropriate use of atoms vs molecules
- [ ] Consistent patterns applied
- [ ] WCAG compliance maintained
- [ ] Performance acceptable

---

## 📈 **Success Metrics**

### **Code Quality Indicators:**
- **DRY Score**: >85% (good), >90% (excellent)
- **Atomic Adoption**: >90% (target)
- **Molecular Usage**: 30-40% (optimal range)
- **Semantic HTML**: 100% preserved
- **WCAG Compliance**: 100% maintained

### **Development Experience:**
- **Consistent Patterns**: Easy to understand and maintain
- **Reusability**: Common patterns easily reusable
- **Type Safety**: Full TypeScript coverage
- **Documentation**: Clear guidelines and examples

---

## 🎉 **Conclusion**

Following these guidelines ensures optimal atomic composition while maintaining DRY principles, semantic HTML, and accessibility standards. The key is balancing atomic flexibility with molecular reusability based on actual usage patterns and complexity requirements.

**Remember**: Start simple with atoms, evolve to molecules when patterns emerge, and always prioritize semantic HTML and accessibility.
