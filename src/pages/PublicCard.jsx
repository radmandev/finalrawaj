import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation } from '@tanstack/react-query';
import TemplateNavyGold from '@/components/cards/templates/TemplateNavyGold';
import TemplateDarkMinimal from '@/components/cards/templates/TemplateDarkMinimal';
import TemplatePurpleCoral from '@/components/cards/templates/TemplatePurpleCoral';
import TemplateEarthyMinimal from '@/components/cards/templates/TemplateEarthyMinimal';
import TemplatePinkModern from '@/components/cards/templates/TemplatePinkModern';
import TemplateOrangePro from '@/components/cards/templates/TemplateOrangePro';
import TemplateNoqtatain1 from '@/components/cards/templates/TemplateNoqtatain1';
import TemplateNoqtatain2 from '@/components/cards/templates/TemplateNoqtatain2';
import TemplateNoqtatain3 from '@/components/cards/templates/TemplateNoqtatain3';
import TemplateNoqtatain4 from '@/components/cards/templates/TemplateNoqtatain4';
import TemplateNoqtatain6 from '@/components/cards/templates/TemplateNoqtatain6';
import TemplateModernGradient from '@/components/cards/templates/TemplateModernGradient';
import TemplateLuxuryGold from '@/components/cards/templates/TemplateLuxuryGold';
import TemplateTechBlue from '@/components/cards/templates/TemplateTechBlue';
import TemplateSunsetWarm from '@/components/cards/templates/TemplateSunsetWarm';
import TemplateForestGreen from '@/components/cards/templates/TemplateForestGreen';
import ContactFormDialog from '@/components/cards/ContactFormDialog';
import FloatingActions from '@/components/cards/FloatingActions';
import AppointmentSection from '@/components/cards/AppointmentSection';
import CustomFormEmbed from '@/components/cards/CustomFormEmbed';
import ContactCollectionForm from '@/components/cards/ContactCollectionForm';
import { Loader2, AlertCircle } from 'lucide-react';

const templateComponents = {
  navy_gold: TemplateNavyGold,
  dark_minimal: TemplateDarkMinimal,
  purple_coral: TemplatePurpleCoral,
  earthy_minimal: TemplateEarthyMinimal,
  pink_modern: TemplatePinkModern,
  orange_pro: TemplateOrangePro,
  noqtatain1: TemplateNoqtatain1,
  noqtatain2: TemplateNoqtatain2,
  noqtatain3: TemplateNoqtatain3,
  noqtatain4: TemplateNoqtatain4,
  noqtatain6: TemplateNoqtatain6,
  modern_gradient: TemplateModernGradient,
  luxury_gold: TemplateLuxuryGold,
  tech_blue: TemplateTechBlue,
  sunset_warm: TemplateSunsetWarm,
  forest_green: TemplateForestGreen,
  modern: TemplateNavyGold,
  classic: TemplateDarkMinimal,
  minimal: TemplateEarthyMinimal,
  bold: TemplatePurpleCoral,
  gradient: TemplatePinkModern,
  elegant: TemplateOrangePro,
  creative: TemplatePurpleCoral,
};

export default function PublicCard() {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get('slug');
  const source = urlParams.get('source'); // 'qr' if from QR scan

  const [visitorId] = useState(() => {
    let id = localStorage.getItem('rawajcard_visitor_id');
    if (!id) {
      id = 'v_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('rawajcard_visitor_id', id);
    }
    return id;
  });

  const [showContactForm, setShowContactForm] = useState(false);

  // Fetch card by slug
  const { data: cards, isLoading, error } = useQuery({
    queryKey: ['public-card', slug],
    queryFn: () => base44.entities.BusinessCard.filter({ slug, status: 'published' }),
    enabled: !!slug
  });

  const card = cards?.[0];

  // Track view mutation
  const trackViewMutation = useMutation({
    mutationFn: (viewData) => base44.entities.CardView.create(viewData)
  });

  // Track page view
  useEffect(() => {
    if (card) {
      const viewType = source === 'qr' ? 'qr_scan' : 'page_view';
      
      trackViewMutation.mutate({
        card_id: card.id,
        card_owner: card.created_by,
        view_type: viewType,
        visitor_id: visitorId,
        user_agent: navigator.userAgent,
        referrer: document.referrer || ''
      });

      // Update card view/scan count
      const updateData = viewType === 'qr_scan' 
        ? { scan_count: (card.scan_count || 0) + 1 }
        : { view_count: (card.view_count || 0) + 1 };
      
      base44.entities.BusinessCard.update(card.id, updateData);
    }
  }, [card?.id]);

  // Track link clicks
  const handleLinkClick = (linkType) => {
    if (card) {
      trackViewMutation.mutate({
        card_id: card.id,
        card_owner: card.created_by,
        view_type: 'link_click',
        clicked_link: linkType,
        visitor_id: visitorId
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!card || error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950">
        <div className="text-center p-8">
          <AlertCircle className="h-16 w-16 mx-auto text-slate-400 mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Card Not Found
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            This card doesn't exist or is not published.
          </p>
          <div className="mt-4 text-xs text-slate-400 font-mono bg-slate-100 dark:bg-slate-800 p-4 rounded">
            <p>Debug Info:</p>
            <p>Slug: {slug || 'none'}</p>
            <p>Pathname: {window.location.pathname}</p>
            <p>Cards found: {cards?.length || 0}</p>
            <p>Error: {error?.message || 'none'}</p>
          </div>
        </div>
      </div>
    );
  }

  const detectLanguage = () => {
    const userLang = navigator.language || navigator.userLanguage;
    return userLang.startsWith('ar') ? 'ar' : 'en';
  };

  const isRTL = detectLanguage() === 'ar';
  
  const TemplateComponent = templateComponents[card.template] || TemplateNavyGold;

  const cardWithActions = {
    ...card,
    onShareDetails: () => setShowContactForm(true)
  };

  return (
    <div className={cn("min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-4", isRTL && "rtl")}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Tajawal:wght@300;400;500;700&display=swap');

        body {
          font-family: ${isRTL ? "'Tajawal', sans-serif" : "'Inter', sans-serif"};
        }
      `}</style>

      {/* Mobile-sized Container */}
      <div className="w-full max-w-md mx-auto relative">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
          <TemplateComponent 
            card={cardWithActions} 
            isRTL={isRTL}
            onLinkClick={handleLinkClick}
          />
          
          <AppointmentSection card={card} isRTL={isRTL} />
          <CustomFormEmbed card={card} isRTL={isRTL} />
        </div>

        {/* Powered by Footer */}
        <div className="mt-4 text-center">
          <a 
            href="https://my.rawajcard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg text-sm text-slate-500 hover:text-teal-600 transition-colors"
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6962369d7645fd9abc56cb8f/e91911fe6_rawajcardlogo.png"
              alt="Rawajcard"
              className="h-4 w-4"
            />
            <span>Get your free card</span>
          </a>
        </div>
      </div>

      <ContactFormDialog
        isOpen={showContactForm}
        onClose={() => setShowContactForm(false)}
        cardId={card.id}
        cardOwner={card.created_by}
        cardName={isRTL && card.name_ar ? card.name_ar : card.name}
      />

      <FloatingActions 
        card={card} 
        isRTL={isRTL}
        cardUrl={window.location.href}
      />

      <ContactCollectionForm card={card} isRTL={isRTL} />
    </div>
  );
}