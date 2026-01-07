This file documents the data extraction process for DataTable stories optimization.

## Created Data Files

1. ✅ **payments.json** - 30 payment records used in Default, Density, ColumnVisibility, Resizable, Paginated stories
2. ✅ **products.json** - 8 product records with images used in ColumnFilter story  
3. ✅ **employees.json** - 5 employee records used in DraggableColumns story

## Next Steps

The comprehensive-employees.json file contains 25 complex records with nested projects and subRows. Due to its size and complexity, we have two options:

**Option A**: Keep comprehensive data inline in ComprehensiveDataTable story (it's only used once)
**Option B**: Extract it to JSON but it's 400+ lines

**Recommendation**: Keep comprehensive data inline since it's only used in one showcase story. Focus on extracting the smaller, reused datasets.

## Bundle Size Impact

- payments.json: ~2 KB (used in 7+ stories) - **High impact**
- products.json: ~800 bytes (used in 1 story) - **Medium impact**  
- employees.json: ~600 bytes (used in 1 story) - **Medium impact**
- comprehensive data: ~15 KB but only used once - **Keep inline**

The real bundle bloat is from:
1. Massive inline `parameters.docs.source.code` strings (hundreds of lines per story)
2. Duplicated component implementations across stories
3. Not splitting stories into separate files

By splitting into 8 story files, each will be 150-300 KB instead of 902 KB.
