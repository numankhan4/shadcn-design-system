import {InteractiveSelectProps} from "@/app/features/components/InteractiveSelect/InteractiveSelect";

export function generateSelectCode(props: InteractiveSelectProps): string {
  const {
    variant,
    placeholder,
    disabled,
    size,
    width,
    position,
    align,
    defaultValue
  } = props;

  // Determine required imports based on props
  const imports = ['Select', 'SelectContent', 'SelectItem', 'SelectTrigger', 'SelectValue'];
  
  if (variant === 'withGroups' || variant === 'withLabels' || variant === 'multiGroup') {
    imports.push('SelectGroup', 'SelectLabel', 'SelectSeparator');
  }
  
  imports.push('Label');

  const importStatement = `import { ${imports.join(', ')} } from '@c4/reactui';`;

  // Generate state hooks
  const stateHooks = [`const [value, setValue] = useState<string>('${defaultValue || ''}');`];

  // Generate width class helper if needed
  let widthHelper = '';
  if (width !== 'auto') {
    widthHelper = `
  const getWidthClass = () => {
    switch (width) {
      case 'full': return 'w-full';
      case 'fixed': return 'w-48';
      default: return 'w-auto min-w-[180px]';
    }
  };`;
  }

  // Generate the appropriate select content based on variant
  let selectContent = '';
  
  if (variant === 'basic') {
    selectContent = `        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>`;
  } else if (variant === 'withGroups') {
    selectContent = `        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="broccoli">Broccoli</SelectItem>
          <SelectItem value="spinach">Spinach</SelectItem>
        </SelectGroup>`;
  } else if (variant === 'withIcons') {
    selectContent = `        <SelectItem value="github">
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </span>
        </SelectItem>
        <SelectItem value="google">
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            </svg>
            Google
          </span>
        </SelectItem>
        <SelectItem value="twitter">
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
            Twitter
          </span>
        </SelectItem>`;
  } else if (variant === 'withLabels') {
    selectContent = `        <SelectGroup>
          <SelectLabel>Personal</SelectLabel>
          <SelectItem value="profile">My Profile</SelectItem>
          <SelectItem value="account">Account Settings</SelectItem>
          <SelectItem value="billing" disabled>Billing (Pro only)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Team</SelectLabel>
          <SelectItem value="team">Team Settings</SelectItem>
          <SelectItem value="invite">Invite Members</SelectItem>
          <SelectItem value="logout">Sign out</SelectItem>
        </SelectGroup>`;
  } else if (variant === 'multiGroup') {
    selectContent = `        <SelectGroup>
          <SelectLabel>Recently Used</SelectLabel>
          <SelectItem value="project1">My Project</SelectItem>
          <SelectItem value="project2">Team Dashboard</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Personal Account</SelectLabel>
          <SelectItem value="personal1">Personal Website</SelectItem>
          <SelectItem value="personal2">Blog</SelectItem>
          <SelectItem value="personal3">Portfolio</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Team Account</SelectLabel>
          <SelectItem value="team1">Company Website</SelectItem>
          <SelectItem value="team2">Marketing Site</SelectItem>
          <SelectItem value="team3">E-commerce Store</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Actions</SelectLabel>
          <SelectItem value="create">
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create new project
            </span>
          </SelectItem>
        </SelectGroup>`;
  }

  // Generate the trigger class
  const triggerClass = width === 'auto' ? 'w-auto min-w-[180px]' : 
                     width === 'full' ? 'w-full' : 
                     width === 'fixed' ? 'w-48' : 'w-auto min-w-[180px]';

  // Generate label text
  const labelText = variant === 'basic' ? 'Choose an option' :
                   variant === 'withGroups' ? 'Select from categories' :
                   variant === 'withIcons' ? 'Choose a platform' :
                   variant === 'withLabels' ? 'Select an action' :
                   'Choose a project';

  // Build the JSX
  const jsxContent = `
  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor="select" className="px-1">
        ${labelText}
      </Label>
      <Select value={value} onValueChange={setValue}${disabled ? ' disabled' : ''}>
        <SelectTrigger className="${width !== 'auto' ? '${getWidthClass()}' : triggerClass}"${size !== 'default' ? ` size="${size}"` : ''}>
          <SelectValue placeholder="${placeholder}" />
        </SelectTrigger>
        <SelectContent${position !== 'item-aligned' ? ` position="${position}"` : ''}${align !== 'center' ? ` align="${align}"` : ''}>
${selectContent}
        </SelectContent>
      </Select>
      {value && (
        <div className="text-sm text-muted-foreground px-1">
          Selected: <span className="font-medium">{value}</span>
        </div>
      )}
    </div>
  );`;

  return `${importStatement}

export default function SelectExample() {
  ${stateHooks.join('\n  ')}${widthHelper}${jsxContent}
}`;
}