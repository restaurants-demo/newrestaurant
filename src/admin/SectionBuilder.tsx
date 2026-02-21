import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getAllPages } from '@/services/page.service';
import { getSections, createSection, updateSection, deleteSection } from '@/services/section.service';
import { useQuery } from '@/hooks/useQuery';
import type { Section, SectionType } from '@/types/database';

const SECTION_TYPES: SectionType[] = [
  'hero',
  'about',
  'menu',
  'gallery',
  'testimonials',
  'contact',
  'reservation',
];

export function SectionBuilder() {
  const { restaurantId } = useRestaurant();
  const [pages, , , refetchPages] = useQuery(
    () => (restaurantId ? getAllPages(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [sections, , , refetchSections] = useQuery(
    () => (selectedPageId ? getSections(selectedPageId) : Promise.resolve([])),
    [selectedPageId]
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('{}');

  const handleAddSection = async (sectionType: SectionType) => {
    if (!selectedPageId) return;
    const orderIndex = (sections?.length ?? 0);
    await createSection(selectedPageId, sectionType, orderIndex);
    refetchSections();
  };

  const handleUpdateContent = async (section: Section) => {
    try {
      const content = JSON.parse(editContent) as Record<string, unknown>;
      await updateSection(section.id, { content });
      setEditingId(null);
      refetchSections();
    } catch {
      // invalid JSON
    }
  };

  const handleToggleVisibility = async (section: Section) => {
    await updateSection(section.id, { is_visible: !section.is_visible });
    refetchSections();
  };

  const handleDelete = async (id: string) => {
    await deleteSection(id);
    refetchSections();
  };

  return (
    <div className="admin-section-builder">
      <h1>Section Builder</h1>
      <div className="admin-form-row">
        <label>Page</label>
        <select
          value={selectedPageId ?? ''}
          onChange={(e) => setSelectedPageId(e.target.value || null)}
        >
          <option value="">Select page...</option>
          {(pages ?? []).map((p) => (
            <option key={p.id} value={p.id}>
              {p.title} ({p.slug})
            </option>
          ))}
        </select>
      </div>
      {selectedPageId && (
        <>
          <div className="admin-form-section">
            <h2>Add Section</h2>
            <div className="admin-section-types">
              {SECTION_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleAddSection(type)}
                >
                  + {type}
                </button>
              ))}
            </div>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Order</th>
                <th>Visible</th>
                <th>Content</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {(sections ?? [])
                .sort((a, b) => a.order_index - b.order_index)
                .map((s) => (
                  <tr key={s.id}>
                    <td>{s.section_type}</td>
                    <td>{s.order_index}</td>
                    <td>
                      <button type="button" onClick={() => handleToggleVisibility(s)}>
                        {s.is_visible ? 'Yes' : 'No'}
                      </button>
                    </td>
                    <td>
                      {editingId === s.id ? (
                        <>
                          <textarea
                            rows={4}
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => handleUpdateContent(s)}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => {
                            setEditingId(s.id);
                            setEditContent(JSON.stringify(s.content ?? {}, null, 2));
                          }}
                        >
                          Edit JSON
                        </button>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleDelete(s.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
