'use client';

import { useState, useMemo } from 'react';
import { Badge } from '@c4/reactui/components/ui/badge';
import { Button } from '@c4/reactui/components/ui/Button';

interface ChangelogItem {
  version: string;
  sections: Record<string, string[]>;
  packageName: string;
  icon: string;
}

const changelogData: ChangelogItem[] = [];
const packages = [];
const packageIcons: Record<string, string> = {"reactui":"📦","design-tokens":"🎨","shad-icons":"✨","icons":"🎭","component-variants":"🧩"};

export const ChangelogViewer = () => {
  const [selectedPackage, setSelectedPackage] = useState<string>('all');
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [showAllVersions, setShowAllVersions] = useState(false);

  // Filter and limit versions
  const filteredData = useMemo(() => {
    let data = selectedPackage === 'all' 
      ? changelogData 
      : changelogData.filter(item => item.packageName === selectedPackage);
    
    // Show only first 5 versions unless expanded
    return showAllVersions ? data : data.slice(0, 5);
  }, [selectedPackage, showAllVersions]);

  const totalVersions = selectedPackage === 'all' 
    ? changelogData.length 
    : changelogData.filter(item => item.packageName === selectedPackage).length;

  const toggleCard = (idx: number) => {
    setExpandedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getSectionColors = (title: string): string => {
    const colorMap: Record<string, string> = {
      'Major': 'bg-[var(--opacity-destructive-10)] text-destructive border-destructive/30',
      'Minor': 'bg-[var(--opacity-info-10)] text-info border-info/30',
      'Patch': 'bg-muted text-muted-foreground border-muted-foreground/30',
      'Features': 'bg-[var(--opacity-success-10)] text-success border-success/30',
      'Fixed': 'bg-[var(--opacity-warning-10)] text-warning border-warning/30',
    };
    for (const [key, color] of Object.entries(colorMap)) {
      if (title.includes(key)) return color;
    }
    return 'bg-accent text-accent-foreground border-border';
  };

  const getVersionBadgeColor = (version: string): "default" | "secondary" | "destructive" | "outline" => {
    if (version.startsWith('1.') || version.startsWith('2.')) return 'default';
    if (version.startsWith('0.')) return 'secondary';
    return 'outline';
  };

  return (
    <div className="sb-unstyled min-h-screen bg-background py-8 px-4">
      <div className="sb-unstyled max-w-4xl mx-auto">
        {/* Header */}
        <div className="sb-unstyled mb-8">
          <h1 className="sb-unstyled text-3xl font-bold text-foreground mb-2">Changelog</h1>
          <p className="sb-unstyled text-muted-foreground">Track updates across C4 Design System packages</p>
        </div>

        {/* Package Filter */}
        <div className="sb-unstyled flex flex-wrap gap-2 mb-6 p-3 bg-muted/30 rounded-lg border border-border">
          <Button
            variant={selectedPackage === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => { setSelectedPackage('all'); setShowAllVersions(false); }}
            className="sb-unstyled text-xs"
          >
            All Packages
          </Button>
          {packages.map(pkg => (
            <Button
              key={pkg}
              variant={selectedPackage === pkg ? 'default' : 'ghost'}
              size="sm"
              onClick={() => { setSelectedPackage(pkg); setShowAllVersions(false); }}
              className="sb-unstyled text-xs"
            >
              {packageIcons[pkg] || '📦'} {pkg}
            </Button>
          ))}
        </div>

        {/* Timeline */}
        <div className="sb-unstyled relative">
          {/* Timeline line */}
          <div className="sb-unstyled absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

          {/* Version cards */}
          <div className="sb-unstyled space-y-4">
            {filteredData.map((item, idx) => {
              const isExpanded = expandedCards[idx] ?? idx < 2; // Auto-expand first 2
              const sectionEntries = Object.entries(item.sections);
              
              return (
                <div key={idx} className="sb-unstyled relative pl-10">
                  {/* Timeline dot */}
                  <div className="sb-unstyled absolute left-2.5 top-4 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                  
                  {/* Card */}
                  <div className="sb-unstyled bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                    {/* Card header - always visible */}
                    <button
                      onClick={() => toggleCard(idx)}
                      className="sb-unstyled w-full px-4 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors cursor-pointer"
                    >
                      <div className="sb-unstyled flex items-center gap-3">
                        <span className="sb-unstyled text-lg">{item.icon}</span>
                        <span className="sb-unstyled font-semibold text-foreground">{item.packageName}</span>
                        <Badge variant={getVersionBadgeColor(item.version)} className="sb-unstyled text-xs">
                          v{item.version}
                        </Badge>
                        {idx === 0 && selectedPackage === 'all' && (
                          <Badge variant="outline" className="sb-unstyled text-xs bg-success/10 text-success border-success/30">
                            Latest
                          </Badge>
                        )}
                      </div>
                      <span className="sb-unstyled text-muted-foreground text-sm">
                        {isExpanded ? '▼' : '▶'} {sectionEntries.length} section{sectionEntries.length !== 1 ? 's' : ''}
                      </span>
                    </button>

                    {/* Card content - collapsible */}
                    {isExpanded && (
                      <div className="sb-unstyled px-4 pb-4 space-y-3 border-t border-border pt-3">
                        {sectionEntries.map(([sectionTitle, items]) => {
                          const colorClass = getSectionColors(sectionTitle);
                          const sectionKey = `${idx}-${sectionTitle}`;
                          const isSecExpanded = expandedSections[sectionKey];
                          const displayItems = isSecExpanded ? items : items.slice(0, 3);
                          const remaining = items.length - 3;
                          
                          return (
                            <div key={sectionTitle} className={'sb-unstyled rounded-md p-3 border ' + colorClass}>
                              <div className="sb-unstyled flex items-center justify-between mb-2">
                                <span className="sb-unstyled text-xs font-bold uppercase tracking-wide">{sectionTitle}</span>
                                <span className="sb-unstyled text-xs opacity-70">{items.length} item{items.length !== 1 ? 's' : ''}</span>
                              </div>
                              <ul className="sb-unstyled space-y-1.5">
                                {displayItems.map((changeItem, i) => (
                                  <li key={i} className="sb-unstyled text-xs flex gap-2 leading-relaxed">
                                    <span className="sb-unstyled opacity-50">•</span>
                                    <span className="sb-unstyled">{changeItem}</span>
                                  </li>
                                ))}
                              </ul>
                              {remaining > 0 && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); toggleSection(sectionKey); }}
                                  className="sb-unstyled text-xs font-medium mt-2 opacity-70 hover:opacity-100 cursor-pointer underline"
                                >
                                  {isSecExpanded ? '▲ Show less' : `▼ Show ${remaining} more`}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load more button */}
          {!showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllVersions(true)}
                className="sb-unstyled"
              >
                Show {totalVersions - 5} more versions
              </Button>
            </div>
          )}
          
          {showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAllVersions(false)}
                className="sb-unstyled"
              >
                ▲ Collapse
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
