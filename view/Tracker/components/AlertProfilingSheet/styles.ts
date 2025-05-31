import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#0E0E10',
  },
  container: {
    flex: 1,
    paddingHorizontal: 31,
  },
  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 15,
    color: '#A8A8A8',
  },
  subLabel: {
    fontSize: 12,
    color: '#9D9D9D',
  },
  selectButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 12,
  },
  selectedButton: {
    borderColor: '#BAC84C',
  },
  selectButtonText: {
    fontSize: 16,
    color: '#8A8A8A',
  },
  selectedButtonText: {
    color: '#BAC84C',
  },
  severityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  severityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  selectedSeverityOption: {
    borderColor: '#BAC84C',
    backgroundColor: 'rgba(186, 200, 76, 0.1)',
  },
  severityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  severityText: {
    fontSize: 14,
    color: '#8A8A8A',
  },
  selectedSeverityText: {
    color: '#BAC84C',
  },
  attachButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadIconContainer: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  uploadText: {
    fontSize: 14,
    color: '#4A4A4A',
  },
  activeUploadText: {
    color: '#BAC84C',
  },
  sendButton: {
    height: 56,
    backgroundColor: '#BAC84C',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 24,
  },
  disabledButton: {
    backgroundColor: '#4A4A4A',
  },
  sendButtonText: {
    fontSize: 16,
    color: '#0E0F10',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0E0E10',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '600',
  },
  modalScrollView: {
    paddingHorizontal: 20,
  },
  riskOption: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    marginBottom: 12,
  },
  selectedRiskOption: {
    borderColor: '#BAC84C',
    backgroundColor: 'rgba(186, 200, 76, 0.1)',
  },
  riskOptionLabel: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 4,
  },
  selectedRiskOptionLabel: {
    color: '#BAC84C',
  },
  riskOptionDescription: {
    fontSize: 14,
    color: '#8A8A8A',
  },
  // Uploaded Media Styles
  uploadedMediaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    marginBottom: 8,
  },
  uploadedMediaContent: {
    flex: 1,
    marginRight: 16,
  },
  uploadedMediaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  uploadedMediaThumbnail: {
    width: 36,
    height: 36,
    borderRadius: 3,
    borderWidth: 0.3,
    borderColor: '#D3D3D3',
    overflow: 'hidden',
    marginRight: 9,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  uploadedMediaDetails: {
    flex: 1,
  },
  uploadedMediaFilename: {
    fontSize: 14,
    color: '#363636',
    marginBottom: 1,
  },
  uploadedMediaSize: {
    fontSize: 12,
    color: '#575757',
  },
  uploadedMediaProgress: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#F6F6F6',
    borderRadius: 10,
    marginRight: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3F57FF',
    borderRadius: 10,
  },
  progressText: {
    fontSize: 12,
    color: '#797979',
  },
  deleteButton: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
