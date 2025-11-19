export function generateFABCode(props: Record<string, any>): string {
  const {
    variant = 'primary',
    size = 'md',
    shape = 'circle',
    position = 'bottom-right',
    menuDirection = 'up',
    icon = 'Plus',
    showBadge = false,
    badgeCount = 5,
    showMenu = true,
    animation = 'scale',
    disabled = false,
    showBackdrop = true,
    menuItemCount = 3,
  } = props;

  const rootProps = [];
  if (variant !== 'primary') rootProps.push(`variant="${variant}"`);
  if (size !== 'md') rootProps.push(`size="${size}"`);
  if (shape !== 'circle') rootProps.push(`shape="${shape}"`);
  if (position !== 'bottom-right') rootProps.push(`position="${position}"`);
  if (menuDirection !== 'up') rootProps.push(`menuDirection="${menuDirection}"`);
  if (disabled) rootProps.push('disabled');
  if (!showBackdrop) rootProps.push('showBackdrop={false}');

  const triggerProps = [];
  if (icon !== 'Plus') triggerProps.push(`icon="${icon}"`);

  const menuProps = [];
  if (animation !== 'scale') menuProps.push(`animation="${animation}"`);

  const menuItems = [
    { id: 'edit', label: 'Edit', icon: 'Edit' },
    { id: 'share', label: 'Share', icon: 'Share2' },
    { id: 'heart', label: 'Like', icon: 'Heart' },
    { id: 'download', label: 'Download', icon: 'Download' },
    { id: 'archive', label: 'Archive', icon: 'Archive' },
    { id: 'delete', label: 'Delete', icon: 'Trash2' },
  ].slice(0, menuItemCount);

  const imports = ['FABRoot', 'FABTrigger'];
  if (showBadge) imports.push('FABBadge');
  if (showMenu) imports.push('FABMenu', 'FABItem', 'FABLabel');

  let code = `import { ${imports.join(', ')} } from '@c4/reactui';\n\n`;
  code += `export default function Example() {\n`;
  code += `  return (\n`;
  code += `    <FABRoot${rootProps.length > 0 ? ' ' + rootProps.join(' ') : ''}>\n`;
  code += `      <FABTrigger${triggerProps.length > 0 ? ' ' + triggerProps.join(' ') : ''} ariaLabel="Actions">\n`;
  
  if (showBadge) {
    code += `        <FABBadge count={${badgeCount}} />\n`;
  }
  
  code += `      </FABTrigger>\n`;

  if (showMenu) {
    code += `\n`;
    code += `      <FABMenu${menuProps.length > 0 ? ' ' + menuProps.join(' ') : ''}>\n`;
    
    menuItems.forEach(item => {
      const itemProps = [
        `id="${item.id}"`,
        `label="${item.label}"`,
        `icon="${item.icon}"`
      ];
      if (item.id === 'delete') {
        itemProps.push('variant="destructive"');
      }
      
      code += `        <FABItem ${itemProps.join(' ')}>\n`;
      code += `          <FABLabel>${item.label}</FABLabel>\n`;
      code += `        </FABItem>\n`;
    });
    
    code += `      </FABMenu>\n`;
  }

  code += `    </FABRoot>\n`;
  code += `  );\n`;
  code += `}`;

  return code;
}
