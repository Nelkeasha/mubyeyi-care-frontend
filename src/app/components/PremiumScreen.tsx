import { useState } from "react";
import { ArrowLeft, Phone, MessageCircle, Video, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router";

export function PremiumScreen() {
  const navigate = useNavigate();
  const [carrier, setCarrier] = useState<"mtn" | "airtel" | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleUnlock = () => {
    if (carrier) {
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
        navigate("/home");
      }, 2500);
    }
  };

  return (
    <div className="h-full bg-[#FFF8F8] flex flex-col relative">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#F2B5B5] to-[#E8898A] px-6 pt-12 pb-8 rounded-b-[2rem]">
        <button
          onClick={() => navigate("/home")}
          className="mb-4 text-white active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white text-2xl font-serif">Talk to a Specialist</h1>
        <p className="text-white/80 text-sm mt-2">Get expert support when you need it</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-32">
        {/* Features */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 mb-6">
          <h3 className="text-[#2D2D2D] mb-4">What you get:</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-[#C85C5C] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[#2D2D2D] text-sm">Direct Phone Support</h4>
                <p className="text-[#2D2D2D]/70 text-xs mt-0.5">
                  Call a healthcare professional anytime
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MessageCircle className="w-5 h-5 text-[#C85C5C] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[#2D2D2D] text-sm">Chat with Experts</h4>
                <p className="text-[#2D2D2D]/70 text-xs mt-0.5">
                  Text-based consultation with nurses and nutritionists
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Video className="w-5 h-5 text-[#C85C5C] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[#2D2D2D] text-sm">Video Consultations</h4>
                <p className="text-[#2D2D2D]/70 text-xs mt-0.5">
                  Face-to-face virtual appointments
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-gradient-to-br from-[#C85C5C] to-[#E8898A] rounded-3xl p-6 text-white mb-6">
          <div className="text-center mb-4">
            <div className="text-4xl font-serif mb-2">50 RWF</div>
            <p className="text-white/80 text-sm">per consultation</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-center text-sm">
            Pay only when you need support
          </div>
        </div>

        {/* Carrier selection */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Select your mobile carrier</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setCarrier("mtn")}
              className={`py-6 px-4 rounded-3xl border-2 transition-all active:scale-95 ${
                carrier === "mtn"
                  ? "bg-[#C85C5C] border-[#C85C5C]"
                  : "bg-white border-[#F2B5B5]"
              }`}
            >
              <div className="text-4xl mb-2">📱</div>
              <div className={`text-sm ${carrier === "mtn" ? "text-white" : "text-[#2D2D2D]"}`}>
                MTN Rwanda
              </div>
            </button>

            <button
              onClick={() => setCarrier("airtel")}
              className={`py-6 px-4 rounded-3xl border-2 transition-all active:scale-95 ${
                carrier === "airtel"
                  ? "bg-[#C85C5C] border-[#C85C5C]"
                  : "bg-white border-[#F2B5B5]"
              }`}
            >
              <div className="text-4xl mb-2">📱</div>
              <div className={`text-sm ${carrier === "airtel" ? "text-white" : "text-[#2D2D2D]"}`}>
                Airtel Rwanda
              </div>
            </button>
          </div>
        </div>

        {/* Terms */}
        <div className="bg-[#FAD4D4]/50 rounded-2xl p-4 mb-6">
          <p className="text-[#2D2D2D]/70 text-xs leading-relaxed">
            By continuing, you agree to deduct 50 RWF from your airtime balance for this consultation.
            You can cancel anytime. No hidden charges.
          </p>
        </div>
      </div>

      {/* Unlock button - fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#F2B5B5]/30 px-6 py-4 safe-area-inset-bottom">
        <button
          onClick={handleUnlock}
          disabled={!carrier}
          className="w-full bg-[#C85C5C] text-white rounded-full py-4 px-6 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E8898A] transition-all active:scale-95"
        >
          Unlock for 50 RWF
        </button>
      </div>

      {/* Confirmation modal */}
      {showConfirmation && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center px-6 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-[fadeIn_0.3s_ease-in]">
            <div className="w-16 h-16 bg-[#F2B5B5]/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-[#C85C5C]" />
            </div>
            <h2 className="text-[#2D2D2D] text-xl mb-2">Payment Successful!</h2>
            <p className="text-[#2D2D2D]/70 text-sm">
              50 RWF deducted from your {carrier === "mtn" ? "MTN" : "Airtel"} airtime.
              A specialist will contact you shortly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
